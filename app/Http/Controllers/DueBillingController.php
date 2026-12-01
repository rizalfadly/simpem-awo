<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use App\Models\DueBilling;
use App\Models\DueCharge;
use App\Models\DuePayment;
use App\Models\DueType;
use App\Models\Member;
use App\Support\Audit;
use App\Support\DuesLedger;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

/** Penerbitan tagihan iuran dan pencatatan pembayarannya. */
class DueBillingController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = [
            'type' => (string) $request->query('type', ''),
            'year' => (string) $request->query('year', ''),
            'q'    => trim((string) $request->query('q', '')),
        ];

        $billings = DueBilling::query()
            ->with('type:id,name,kind')
            ->withCount([
                'charges as charges_count',
                'charges as paid_count' => fn ($q) => $q->where('status', 'paid'),
                'charges as open_count' => fn ($q) => $q->whereIn('status', ['unpaid', 'partial']),
            ])
            ->withSum(['charges as expected' => fn ($q) => $q->where('status', '!=', 'waived')], 'amount')
            ->withSum('charges as collected', 'paid_amount')
            ->when(ctype_digit($filters['type']) && $filters['type'] !== '', fn ($q) => $q->where('due_type_id', (int) $filters['type']))
            ->when(preg_match('/^\d{4}$/', $filters['year']), fn ($q) => $q->whereYear('due_date', (int) $filters['year']))
            ->when($filters['q'] !== '', fn ($q) => $q->where('label', 'like', '%'.$filters['q'].'%'))
            ->orderByDesc('due_date')->orderByDesc('id')
            ->paginate(15)->withQueryString()
            ->through(fn (DueBilling $b) => [
                'id' => $b->id, 'label' => $b->label, 'type' => $b->type->name, 'kind' => $b->type->kind,
                'due_date' => $b->due_date->format('d/m/Y'), 'amount' => $b->amount, 'past_due' => $b->isPastDue(),
                'charges' => $b->charges_count, 'paid' => $b->paid_count, 'open' => $b->open_count,
                'expected' => (int) $b->expected, 'collected' => (int) $b->collected,
            ]);

        return Inertia::render('Dues/Billings', [
            'billings' => $billings, 'filters' => $filters,
            'types'    => DueType::orderBy('name')->get(['id', 'name']),
            'can'      => ['manage' => $request->user()->can('dues.manage')],
        ]);
    }

    public function create(Request $request): Response
    {
        return Inertia::render('Dues/BillingForm', [
            'types'      => DueType::where('is_active', true)->orderBy('name')->get(['id', 'name', 'kind', 'default_amount']),
            'activities' => Activity::visibleTo($request->user())->orderByDesc('starts_at')->limit(200)->get(['id', 'code', 'title']),
            'members'    => Member::where('status', Member::ACTIVE)->orderBy('name')->get(['id', 'name', 'nomor_anggota']),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'due_type_id'   => ['required', 'integer', Rule::exists('due_types', 'id')->where('is_active', true)],
            'label'         => ['required', 'string', 'max:150'],
            'period_month'  => ['nullable', 'date_format:Y-m'],
            'occasion_date' => ['nullable', 'date'],
            'activity_id'   => ['nullable', 'integer', 'exists:activities,id'],
            'amount'        => ['required', 'integer', 'min:1', 'max:1000000000'],
            'due_date'      => ['required', 'date'],
            'audience'      => ['required', Rule::in(['all', 'selected'])],
            'member_ids'    => ['nullable', 'array', 'required_if:audience,selected'],
            'member_ids.*'  => ['integer', 'exists:members,id'],
            'notes'         => ['nullable', 'string', 'max:500'],
        ], [
            'due_type_id.required'  => 'Pilih jenis iuran.',
            'label.required'        => 'Nama tagihan wajib diisi.',
            'amount.required'       => 'Nominal wajib diisi.',
            'amount.integer'        => 'Nominal harus berupa angka bulat (rupiah).',
            'amount.min'            => 'Nominal minimal Rp 1.',
            'due_date.required'     => 'Tanggal jatuh tempo wajib diisi.',
            'period_month.date_format' => 'Bulan tidak valid.',
            'member_ids.required_if' => 'Pilih minimal satu anggota.',
        ]);

        $type = DueType::findOrFail($data['due_type_id']);

        $period = null;
        if ($type->kind === 'monthly') {
            if (empty($data['period_month'])) {
                throw ValidationException::withMessages(['period_month' => 'Pilih bulan iuran.']);
            }
            $period = Carbon::createFromFormat('Y-m', $data['period_month'])->startOfMonth();
            if (DueBilling::where('due_type_id', $type->id)->whereDate('period_month', $period->toDateString())->exists()) {
                throw ValidationException::withMessages(['period_month' => "Tagihan {$type->name} untuk bulan itu sudah diterbitkan. Gunakan \"Tambahkan anggota baru\" pada tagihan tersebut."]);
            }
        }

        $exempt = $type->exemptions()->pluck('member_id')->all();
        $members = Member::query()->where('status', Member::ACTIVE)
            ->when($data['audience'] === 'selected', fn ($q) => $q->whereIn('id', $data['member_ids'] ?? []))
            ->whereNotIn('id', $exempt)->pluck('id');

        if ($members->isEmpty()) {
            throw ValidationException::withMessages(['member_ids' => 'Tidak ada anggota aktif yang akan ditagih (mungkin semuanya dibebaskan).']);
        }

        $billing = DB::transaction(function () use ($request, $data, $type, $period, $members) {
            $billing = DueBilling::create([
                'due_type_id' => $type->id, 'label' => $data['label'], 'period_month' => $period,
                'occasion_date' => $data['occasion_date'] ?? null, 'activity_id' => $data['activity_id'] ?? null,
                'amount' => $data['amount'], 'due_date' => $data['due_date'], 'audience' => $data['audience'],
                'notes' => $data['notes'] ?? null, 'created_by' => $request->user()->id,
            ]);
            $this->insertCharges($billing, $members->all());

            return $billing;
        });

        $skipped = count($exempt);
        Audit::record('created', "Tagihan {$billing->label} diterbitkan untuk {$members->count()} anggota", $billing);

        return to_route('dues.billings.show', $billing)->with('success', "Tagihan diterbitkan untuk {$members->count()} anggota".($skipped ? " ({$skipped} anggota dibebaskan dari jenis iuran ini dilewati)" : '').'.');
    }

    public function show(Request $request, DueBilling $billing): Response
    {
        $user = $request->user();
        $billing->load(['type:id,name,kind', 'activity:id,title']);

        $charges = $billing->charges()->with(['member:id,name,nomor_anggota', 'payments.transaction.report'])->get()
            ->sortBy(fn (DueCharge $c) => $c->member->name)->values();

        $rows = $charges->map(function (DueCharge $c) use ($billing) {
            $c->setRelation('billing', $billing);

            return [
                'id' => $c->id, 'member' => $c->member->name, 'number' => $c->member->nomor_anggota,
                'amount' => $c->amount, 'paid' => $c->paid_amount, 'outstanding' => $c->outstanding(),
                'status' => $c->status, 'status_label' => DueCharge::STATUSES[$c->status] ?? $c->status,
                'overdue' => $c->isOverdue(), 'waived_reason' => $c->waived_reason,
                'payments' => $c->payments->map(fn ($p) => [
                    'id' => $p->id, 'amount' => $p->amount, 'paid_on' => $p->paid_on->format('d/m/Y'),
                    'method' => DuePayment::METHODS[$p->method] ?? $p->method, 'note' => $p->note,
                    'reference' => $p->transaction?->reference,
                    'can_void' => (bool) ($p->transaction?->report?->isEditable()),
                ])->values(),
            ];
        });

        $hasPayments = $charges->contains(fn ($c) => $c->payments->isNotEmpty());

        return Inertia::render('Dues/BillingShow', [
            'billing' => [
                'id' => $billing->id, 'label' => $billing->label, 'type' => $billing->type->name, 'kind' => $billing->type->kind,
                'period' => $billing->period_month?->format('m/Y'), 'occasion_date' => $billing->occasion_date?->format('d/m/Y'),
                'activity' => $billing->activity?->title, 'amount' => $billing->amount, 'due_date' => $billing->due_date->format('d/m/Y'),
                'past_due' => $billing->isPastDue(), 'audience' => $billing->audience, 'notes' => $billing->notes,
            ],
            'charges' => $rows,
            'stats' => [
                'expected'  => (int) $charges->where('status', '!=', 'waived')->sum('amount'),
                'collected' => (int) $charges->sum('paid_amount'),
                'paid'      => $charges->where('status', 'paid')->count(),
                'total'     => $charges->count(),
            ],
            'can' => [
                'manage' => $user->can('dues.manage'),
                'pay'    => $user->can('dues.manage') && $user->can('finance.record'),
                'delete' => $user->can('dues.manage') && ! $hasPayments,
                'sync'   => $user->can('dues.manage') && $billing->audience === 'all',
            ],
            'methods' => DuePayment::METHODS,
        ]);
    }

    /** Tambahkan tagihan untuk anggota aktif yang belum tertagih (mis. anggota baru). Hanya untuk tagihan "semua anggota". */
    public function sync(DueBilling $billing): RedirectResponse
    {
        if ($billing->audience !== 'all') {
            return back()->with('error', 'Tagihan ini hanya untuk anggota terpilih.');
        }

        $have = $billing->charges()->pluck('member_id')->all();
        $exempt = $billing->type->exemptions()->pluck('member_id')->all();
        $missing = Member::where('status', Member::ACTIVE)->whereNotIn('id', array_merge($have, $exempt))->pluck('id')->all();

        if (! $missing) {
            return back()->with('success', 'Semua anggota aktif sudah tertagih.');
        }

        $this->insertCharges($billing, $missing);
        Audit::record('updated', 'Menambahkan '.count($missing)." anggota ke tagihan {$billing->label}", $billing);

        return back()->with('success', count($missing).' anggota ditambahkan ke tagihan.');
    }

    public function destroy(DueBilling $billing): RedirectResponse
    {
        if (DuePayment::query()->whereIn('charge_id', $billing->charges()->select('id'))->exists()) {
            return back()->with('error', 'Tagihan sudah memiliki pembayaran dan tidak dapat dihapus.');
        }

        Audit::record('deleted', "Tagihan {$billing->label} dihapus", $billing);
        $billing->delete();   // tagihan anggota ikut terhapus (cascade)

        return to_route('dues.billings.index')->with('success', 'Tagihan dihapus.');
    }

    /** Catat lunas sekaligus untuk anggota terpilih (mis. kas pertemuan yang dibayar tunai di tempat). */
    public function paySelected(Request $request, DueBilling $billing): RedirectResponse
    {
        $data = $request->validate([
            'charge_ids'   => ['required', 'array', 'min:1'],
            'charge_ids.*' => ['integer'],
            'paid_on'      => ['required', 'date', 'before_or_equal:today'],
            'method'       => ['required', Rule::in(array_keys(DuePayment::METHODS))],
        ], ['charge_ids.required' => 'Pilih minimal satu anggota.', 'paid_on.before_or_equal' => 'Tanggal bayar tidak boleh di masa depan.']);

        $charges = $billing->charges()->whereIn('id', $data['charge_ids'])->get();
        $ok = 0;
        $failed = [];

        foreach ($charges as $charge) {
            if ($charge->outstanding() <= 0) {
                continue;
            }
            try {
                DuesLedger::record($charge, $charge->outstanding(), $data['paid_on'], $data['method'], null, null, $request->user());
                $ok++;
            } catch (ValidationException $e) {
                $failed[] = $charge->member->name.': '.collect($e->errors())->flatten()->first();
            }
        }

        $flash = back();
        if ($ok) {
            $flash = $flash->with('success', "{$ok} pembayaran dicatat sebagai kas masuk.");
        }
        if ($failed) {
            $flash = $flash->with('error', 'Sebagian gagal: '.implode(' | ', array_slice($failed, 0, 3)));
        }
        if (! $ok && ! $failed) {
            $flash = $flash->with('error', 'Tidak ada tagihan terbuka pada pilihan tersebut.');
        }

        return $flash;
    }

    /** @param  int[]  $memberIds */
    private function insertCharges(DueBilling $billing, array $memberIds): void
    {
        $now = now();
        foreach (array_chunk($memberIds, 200) as $chunk) {
            DueCharge::insert(array_map(fn ($id) => [
                'billing_id' => $billing->id, 'member_id' => $id, 'amount' => $billing->amount,
                'paid_amount' => 0, 'status' => 'unpaid', 'created_at' => $now, 'updated_at' => $now,
            ], $chunk));
        }
    }
}
