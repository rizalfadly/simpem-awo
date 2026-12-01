<?php

namespace App\Http\Controllers;

use App\Models\DueExemption;
use App\Models\DueType;
use App\Models\FinanceCategory;
use App\Models\Member;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

/** Jenis iuran (bulanan, per pertemuan, kegiatan) dan pengecualiannya. */
class DueTypeController extends Controller
{
    public function index(): Response
    {
        $exemptions = DueExemption::with('member:id,name,nomor_anggota')->get()->groupBy('due_type_id');

        return Inertia::render('Dues/Types', [
            'types' => DueType::with('category:id,name')->withCount('billings')->orderBy('name')->get()->map(fn (DueType $t) => [
                'id' => $t->id, 'name' => $t->name, 'kind' => $t->kind, 'kind_label' => $t->kindLabel(),
                'default_amount' => $t->default_amount, 'category_id' => $t->finance_category_id, 'category' => $t->category?->name,
                'description' => $t->description, 'is_active' => $t->is_active, 'billings_count' => $t->billings_count,
                'exemptions' => ($exemptions[$t->id] ?? collect())->map(fn ($e) => [
                    'id' => $e->id, 'member' => $e->member?->name, 'number' => $e->member?->nomor_anggota, 'reason' => $e->reason,
                ])->values(),
            ]),
            'kinds'      => DueType::KINDS,
            'categories' => FinanceCategory::where('type', 'income')->where('is_active', true)->orderBy('name')->get(['id', 'name']),
            'members'    => Member::where('status', Member::ACTIVE)->orderBy('name')->get(['id', 'name', 'nomor_anggota']),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request, creating: true);

        DueType::create($data);

        return back()->with('success', 'Jenis iuran ditambahkan.');
    }

    public function update(Request $request, DueType $type): RedirectResponse
    {
        $type->update($this->validated($request, $type));   // jenis (bulanan/pertemuan/kegiatan) tidak dapat diubah

        return back()->with('success', 'Jenis iuran diperbarui.');
    }

    public function destroy(DueType $type): RedirectResponse
    {
        if ($type->billings()->exists()) {
            return back()->with('error', 'Jenis iuran sudah punya tagihan. Nonaktifkan saja, jangan dihapus.');
        }

        $type->delete();

        return back()->with('success', 'Jenis iuran dihapus.');
    }

    public function storeExemption(Request $request, DueType $type): RedirectResponse
    {
        $data = $request->validate([
            'member_id' => ['required', 'integer', Rule::exists('members', 'id')->whereNull('deleted_at')],
            'reason'    => ['required', 'string', 'max:255'],
        ], ['member_id.required' => 'Pilih anggota.', 'reason.required' => 'Alasan pembebasan wajib diisi (mis. pelajar, tidak mampu).']);

        if ($type->exemptions()->where('member_id', $data['member_id'])->exists()) {
            return back()->with('error', 'Anggota ini sudah dibebaskan dari jenis iuran tersebut.');
        }

        $type->exemptions()->create($data + ['created_by' => $request->user()->id]);

        return back()->with('success', 'Anggota dibebaskan dari iuran ini untuk tagihan berikutnya.');
    }

    public function destroyExemption(DueExemption $exemption): RedirectResponse
    {
        $exemption->delete();

        return back()->with('success', 'Pembebasan dicabut.');
    }

    private function validated(Request $request, ?DueType $type = null, bool $creating = false): array
    {
        return $request->validate([
            'name'                => ['required', 'string', 'max:80', Rule::unique('due_types', 'name')->ignore($type?->id)],
            'kind'                => [$creating ? 'required' : 'prohibited', Rule::in(array_keys(DueType::KINDS))],
            'default_amount'      => ['required', 'integer', 'min:0', 'max:1000000000'],
            'finance_category_id' => ['required', 'integer', Rule::exists('finance_categories', 'id')->where('type', 'income')->where('is_active', true)],
            'description'         => ['nullable', 'string', 'max:500'],
            'is_active'           => ['required', 'boolean'],
        ], [
            'name.required'                => 'Nama jenis iuran wajib diisi.',
            'name.unique'                  => 'Nama jenis iuran sudah ada.',
            'kind.prohibited'              => 'Jenis (bulanan/pertemuan/kegiatan) tidak dapat diubah setelah dibuat.',
            'default_amount.integer'       => 'Nominal harus berupa angka bulat (rupiah).',
            'finance_category_id.required' => 'Pilih kategori kas masuk.',
            'finance_category_id.exists'   => 'Kategori harus berupa kas masuk yang aktif.',
        ]);
    }
}
