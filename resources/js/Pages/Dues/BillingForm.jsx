import { Head, useForm } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Button, Card, Field, Input, PageHeader, Select, inputCls } from '@/Components/ui';
import { rupiah } from '@/lib/format';

export default function BillingForm({ types, activities, members }) {
    const today = new Date();
    const plus7 = new Date(Date.now() + 7 * 86400000).toLocaleDateString('en-CA');
    const { data, setData, post, processing, errors } = useForm({
        due_type_id: '', label: '', period_month: today.toISOString().slice(0, 7), occasion_date: '', activity_id: '',
        amount: '', due_date: plus7, audience: 'all', member_ids: [], notes: '',
    });
    const [search, setSearch] = useState('');
    const type = types.find((t) => String(t.id) === String(data.due_type_id));
    const filtered = useMemo(() => members.filter((m) => `${m.name} ${m.nomor_anggota}`.toLowerCase().includes(search.toLowerCase())), [members, search]);

    const pickType = (id) => {
        const t = types.find((x) => String(x.id) === String(id));
        setData((d) => ({ ...d, due_type_id: id, amount: t ? t.default_amount : d.amount }));
    };
    const toggle = (id) => setData('member_ids', data.member_ids.includes(id) ? data.member_ids.filter((x) => x !== id) : [...data.member_ids, id]);

    return (
        <AppLayout>
            <Head title="Terbitkan Tagihan" />
            <PageHeader title="Terbitkan tagihan iuran" description="Tagihan dibuat untuk anggota aktif. Anggota yang dibebaskan dari jenis iuran ini otomatis dilewati." />

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    post('/dues/billings');
                }}
                noValidate
            >
                <Card className="max-w-3xl space-y-5 p-6">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Jenis iuran" htmlFor="b_type" error={errors.due_type_id}>
                            <Select id="b_type" value={data.due_type_id} onChange={(e) => pickType(e.target.value)}>
                                <option value="">Pilih jenis iuran</option>
                                {types.map((t) => (
                                    <option key={t.id} value={t.id}>
                                        {t.name}
                                    </option>
                                ))}
                            </Select>
                        </Field>
                        <Field label="Nominal per anggota (Rp)" htmlFor="b_amount" error={errors.amount} hint={data.amount ? rupiah(Number(data.amount)) : undefined}>
                            <Input id="b_amount" type="number" min="1" value={data.amount} onChange={(e) => setData('amount', e.target.value)} />
                        </Field>
                        <div className="sm:col-span-2">
                            <Field label="Nama tagihan" htmlFor="b_label" error={errors.label} hint="Contoh: Iuran Mei 2026, Rapat Rutin 12 Januari, Iuran Bakti Sosial.">
                                <Input id="b_label" value={data.label} onChange={(e) => setData('label', e.target.value)} />
                            </Field>
                        </div>
                        {type?.kind === 'monthly' && (
                            <Field label="Bulan iuran" htmlFor="b_month" error={errors.period_month}>
                                <Input id="b_month" type="month" value={data.period_month} onChange={(e) => setData('period_month', e.target.value)} />
                            </Field>
                        )}
                        {type && type.kind !== 'monthly' && (
                            <Field label={type.kind === 'per_meeting' ? 'Tanggal pertemuan' : 'Tanggal kegiatan'} htmlFor="b_occ" error={errors.occasion_date}>
                                <Input id="b_occ" type="date" value={data.occasion_date} onChange={(e) => setData('occasion_date', e.target.value)} />
                            </Field>
                        )}
                        <Field label="Jatuh tempo" htmlFor="b_due" error={errors.due_date}>
                            <Input id="b_due" type="date" value={data.due_date} onChange={(e) => setData('due_date', e.target.value)} />
                        </Field>
                        {type?.kind === 'activity' && (
                            <div className="sm:col-span-2">
                                <Field label="Kegiatan terkait (opsional)" htmlFor="b_act" error={errors.activity_id}>
                                    <Select id="b_act" value={data.activity_id} onChange={(e) => setData('activity_id', e.target.value)}>
                                        <option value="">Tidak dipilih</option>
                                        {activities.map((a) => (
                                            <option key={a.id} value={a.id}>
                                                {a.code} {a.title}
                                            </option>
                                        ))}
                                    </Select>
                                </Field>
                            </div>
                        )}
                    </div>

                    <fieldset>
                        <legend className="mb-2 text-sm font-semibold">Ditagihkan kepada</legend>
                        <div className="flex flex-wrap gap-4 text-sm">
                            <label className="flex items-center gap-2">
                                <input type="radio" name="audience" checked={data.audience === 'all'} onChange={() => setData('audience', 'all')} className="h-4 w-4 text-[#B3202A] focus:ring-[#B3202A]" />
                                Semua anggota aktif
                            </label>
                            <label className="flex items-center gap-2">
                                <input type="radio" name="audience" checked={data.audience === 'selected'} onChange={() => setData('audience', 'selected')} className="h-4 w-4 text-[#B3202A] focus:ring-[#B3202A]" />
                                Anggota terpilih (mis. yang hadir)
                            </label>
                        </div>
                        {data.audience === 'selected' && (
                            <div className="mt-3 rounded-md border border-[#DDE2E9] p-3">
                                <Input type="search" placeholder="Cari anggota" aria-label="Cari anggota" value={search} onChange={(e) => setSearch(e.target.value)} />
                                <p className="mt-2 text-xs text-[#5B6779]">{data.member_ids.length} dipilih</p>
                                <ul className="mt-2 max-h-56 space-y-0.5 overflow-y-auto">
                                    {filtered.map((m) => (
                                        <li key={m.id}>
                                            <label className="flex items-center gap-2 rounded px-2 py-1 text-sm hover:bg-[#F2F4F7]">
                                                <input type="checkbox" checked={data.member_ids.includes(m.id)} onChange={() => toggle(m.id)} className="h-4 w-4 rounded border-[#CBD2DC] text-[#B3202A] focus:ring-[#B3202A]" />
                                                {m.name} <span className="text-xs text-[#8A94A4]">{m.nomor_anggota}</span>
                                            </label>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {errors.member_ids && <p role="alert" className="mt-1.5 text-xs font-medium text-[#B3202A]">{errors.member_ids}</p>}
                    </fieldset>

                    <Field label="Catatan (opsional)" htmlFor="b_notes" error={errors.notes}>
                        <textarea id="b_notes" rows={2} value={data.notes} onChange={(e) => setData('notes', e.target.value)} className={inputCls} />
                    </Field>

                    <div className="flex gap-2 border-t border-[#EEF1F5] pt-5">
                        <Button type="submit" disabled={processing}>
                            Terbitkan tagihan
                        </Button>
                        <Button variant="secondary" href="/dues/billings">
                            Batal
                        </Button>
                    </div>
                </Card>
            </form>
        </AppLayout>
    );
}
