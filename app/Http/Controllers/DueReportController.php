<?php

namespace App\Http\Controllers;

use App\Models\DueBilling;
use App\Models\DueCharge;
use App\Models\DueType;
use App\Models\Member;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

/** Tunggakan dan rekap pembayaran iuran. Berisi data per anggota, jadi hanya untuk dues.view. */
class DueReportController extends Controller
{
    public function arrears(Request $request): Response
    {
        $scope = $request->query('scope') === 'outstanding' ? 'outstanding' : 'overdue';
        $typeId = ctype_digit((string) $request->query('type')) ? (int) $request->query('type') : null;
        $outstandingSql = 'CAST(due_charges.amount AS SIGNED) - CAST(due_charges.paid_amount AS SIGNED)';

        $base = fn () => DueCharge::query()
            ->join('due_billings', 'due_billings.id', '=', 'due_charges.billing_id')
            ->whereIn('due_charges.status', ['unpaid', 'partial'])
            ->when($scope === 'overdue', fn ($q) => $q->where('due_billings.due_date', '<', today()->toDateString()))
            ->when($typeId, fn ($q) => $q->where('due_billings.due_type_id', $typeId));

        $summary = $base()->selectRaw("COUNT(DISTINCT due_charges.member_id) as members, COALESCE(SUM({$outstandingSql}), 0) as outstanding")->first();

        $grouped = $base()
            ->selectRaw("due_charges.member_id, COUNT(*) as charge_count, SUM({$outstandingSql}) as outstanding, MIN(due_billings.due_date) as oldest")
            ->groupBy('due_charges.member_id')
            ->orderByDesc('outstanding')
            ->paginate(15)->withQueryString();

        $ids = $grouped->getCollection()->pluck('member_id');
        $members = Member::whereIn('id', $ids)->get(['id', 'name', 'nomor_anggota'])->keyBy('id');
        $charges = DueCharge::with('billing:id,label,due_date')
            ->whereIn('member_id', $ids)->whereIn('status', ['unpaid', 'partial'])
            ->when($scope === 'overdue', fn ($q) => $q->whereHas('billing', fn ($b) => $b->where('due_date', '<', today())))
            ->when($typeId, fn ($q) => $q->whereHas('billing', fn ($b) => $b->where('due_type_id', $typeId)))
            ->get()->groupBy('member_id');

        $rows = $grouped->through(fn ($r) => [
            'member_id' => $r->member_id, 'name' => $members[$r->member_id]->name ?? '-', 'number' => $members[$r->member_id]->nomor_anggota ?? '',
            'count' => (int) $r->charge_count, 'outstanding' => (int) $r->outstanding, 'oldest' => date('d/m/Y', strtotime($r->oldest)),
            'charges' => ($charges[$r->member_id] ?? collect())->map(fn (DueCharge $c) => [
                'id' => $c->id, 'billing_id' => $c->billing_id, 'label' => $c->billing->label, 'due_date' => $c->billing->due_date->format('d/m/Y'),
                'outstanding' => $c->outstanding(), 'overdue' => $c->billing->due_date->lt(today()),
            ])->values(),
        ]);

        return Inertia::render('Dues/Arrears', [
            'rows' => $rows, 'scope' => $scope, 'type' => $typeId ? (string) $typeId : '',
            'summary' => ['members' => (int) $summary->members, 'outstanding' => (int) $summary->outstanding],
            'types' => DueType::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function recap(Request $request): Response
    {
        [$year, $typeId] = $this->filters($request);

        $billings = $this->billingsFor($year, $typeId)
            ->with('type:id,name,kind')
            ->withCount(['charges as charges_count', 'charges as paid_count' => fn ($q) => $q->where('status', 'paid')])
            ->withSum(['charges as expected' => fn ($q) => $q->where('status', '!=', 'waived')], 'amount')
            ->withSum('charges as collected', 'paid_amount')
            ->orderBy('due_date')->get();

        $rows = $billings->map(fn (DueBilling $b) => [
            'id' => $b->id, 'label' => $b->label, 'type' => $b->type->name, 'due_date' => $b->due_date->format('d/m/Y'),
            'expected' => (int) $b->expected, 'collected' => (int) $b->collected, 'outstanding' => max(0, (int) $b->expected - (int) $b->collected),
            'paid' => $b->paid_count, 'charges' => $b->charges_count,
        ]);

        $matrix = null;
        $selected = $typeId ? DueType::find($typeId) : null;
        if ($selected && $selected->kind === 'monthly') {
            $byMember = DueCharge::with(['member:id,name,nomor_anggota', 'billing:id,period_month'])
                ->whereHas('billing', fn ($b) => $b->where('due_type_id', $typeId)->whereYear('period_month', $year))
                ->get()->groupBy('member_id');

            $matrix = $byMember->map(function ($charges) {
                $m = $charges->first()->member;

                return [
                    'name' => $m->name, 'number' => $m->nomor_anggota,
                    'cells' => $charges->mapWithKeys(fn (DueCharge $c) => [(int) $c->billing->period_month->format('n') => ['status' => $c->status, 'outstanding' => $c->outstanding()]])->all(),
                ];
            })->sortBy('name')->values();
        }

        return Inertia::render('Dues/Recap', [
            'year' => $year, 'type' => $typeId ? (string) $typeId : '', 'types' => DueType::orderBy('name')->get(['id', 'name', 'kind']),
            'rows' => $rows, 'matrix' => $matrix,
            'totals' => [
                'expected' => (int) $rows->sum('expected'), 'collected' => (int) $rows->sum('collected'), 'outstanding' => (int) $rows->sum('outstanding'),
            ],
        ]);
    }

    public function export(Request $request): StreamedResponse
    {
        [$year, $typeId] = $this->filters($request);

        $charges = DueCharge::with(['member:id,name,nomor_anggota', 'billing.type:id,name'])
            ->whereHas('billing', fn ($b) => $b->whereYear('due_date', $year)->when($typeId, fn ($q) => $q->where('due_type_id', $typeId)))
            ->get()->sortBy(fn ($c) => [$c->billing->due_date->toDateString(), $c->member->name]);

        return response()->streamDownload(function () use ($charges) {
            $out = fopen('php://output', 'w');
            fwrite($out, "\xEF\xBB\xBF");   // BOM agar Excel membaca UTF-8
            fputcsv($out, ['Nomor Anggota', 'Nama', 'Jenis Iuran', 'Tagihan', 'Jatuh Tempo', 'Nominal', 'Dibayar', 'Sisa', 'Status']);
            foreach ($charges as $c) {
                fputcsv($out, array_map([$this, 'safeCell'], [
                    $c->member->nomor_anggota, $c->member->name, $c->billing->type->name, $c->billing->label,
                    $c->billing->due_date->format('d/m/Y'), $c->amount, $c->paid_amount, $c->outstanding(), DueCharge::STATUSES[$c->status] ?? $c->status,
                ]));
            }
            fclose($out);
        }, "rekap-iuran-{$year}.csv", ['Content-Type' => 'text/csv; charset=UTF-8']);
    }

    /** Cegah "CSV injection": sel yang diawali = + - @ dibaca Excel sebagai rumus. */
    private function safeCell(mixed $v): mixed
    {
        return is_string($v) && preg_match('/^[=+\-@\t\r]/', $v) ? "'".$v : $v;
    }

    /** @return array{0:int, 1:?int} */
    private function filters(Request $request): array
    {
        $year = (int) $request->query('year', now()->year);
        $year = ($year >= 2000 && $year <= 2100) ? $year : (int) now()->year;
        $typeId = ctype_digit((string) $request->query('type')) ? (int) $request->query('type') : null;

        return [$year, $typeId];
    }

    private function billingsFor(int $year, ?int $typeId)
    {
        return DueBilling::query()->whereYear('due_date', $year)->when($typeId, fn ($q) => $q->where('due_type_id', $typeId));
    }
}
