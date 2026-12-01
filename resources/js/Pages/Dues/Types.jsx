import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Badge, Button, Card, Field, Input, PageHeader, Select, inputCls } from '@/Components/ui';
import { rupiah } from '@/lib/format';

const keep = { preserveScroll: true };

function Exemptions({ type, members }) {
    const f = useForm({ member_id: '', reason: '' });

    return (
        <div className="mt-3 rounded-md bg-[#F7F8FA] p-3">
            <p className="text-xs font-semibold text-[#3B4658]">Anggota yang dibebaskan dari iuran ini</p>
            {type.exemptions.length === 0 ? (
                <p className="mt-1 text-xs text-[#8A94A4]">Belum ada. Pembebasan berlaku untuk tagihan yang diterbitkan berikutnya.</p>
            ) : (
                <ul className="mt-2 space-y-1">
                    {type.exemptions.map((e) => (
                        <li key={e.id} className="flex items-center justify-between gap-2 text-xs">
                            <span>
                                <span className="font-semibold">{e.member}</span> ({e.number}) · {e.reason}
                            </span>
                            <button type="button" onClick={() => window.confirm('Cabut pembebasan?') && router.delete(`/dues/exemptions/${e.id}`, keep)} className="font-semibold text-[#B3202A] hover:underline">
                                Cabut
                            </button>
                        </li>
                    ))}
                </ul>
            )}
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    f.post(`/dues/types/${type.id}/exemptions`, { ...keep, onSuccess: () => f.reset() });
                }}
                noValidate
                className="mt-3 grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
            >
                <div>
                    <Select aria-label="Anggota" value={f.data.member_id} onChange={(e) => f.setData('member_id', e.target.value)}>
                        <option value="">Pilih anggota</option>
                        {members.map((m) => (
                            <option key={m.id} value={m.id}>
                                {m.name} ({m.nomor_anggota})
                            </option>
                        ))}
                    </Select>
                    {f.errors.member_id && <p className="mt-1 text-xs text-[#B3202A]">{f.errors.member_id}</p>}
                </div>
                <div>
                    <Input aria-label="Alasan" placeholder="Alasan (mis. pelajar)" value={f.data.reason} onChange={(e) => f.setData('reason', e.target.value)} />
                    {f.errors.reason && <p className="mt-1 text-xs text-[#B3202A]">{f.errors.reason}</p>}
                </div>
                <Button type="submit" size="sm" variant="secondary" disabled={f.processing}>
                    Bebaskan
                </Button>
            </form>
        </div>
    );
}

export default function Types({ types, kinds, categories, members }) {
    const blank = { name: '', kind: 'monthly', default_amount: '', finance_category_id: '', description: '', is_active: true };
    const f = useForm(blank);
    const [editing, setEditing] = useState(null);
    const [open, setOpen] = useState(null);

    const reset = () => {
        f.setData(blank);
        f.clearErrors();
        setEditing(null);
    };
    const submit = (e) => {
        e.preventDefault();
        const opts = { ...keep, onSuccess: reset };
        if (editing) {
            const { kind, ...rest } = f.data;   // jenis tidak dapat diubah
            router.put(`/dues/types/${editing.id}`, rest, { ...opts, onError: (er) => f.setError(er) });
        } else {
            f.post('/dues/types', opts);
        }
    };
    const edit = (t) => {
        setEditing(t);
        f.clearErrors();
        f.setData({ name: t.name, kind: t.kind, default_amount: t.default_amount, finance_category_id: t.category_id, description: t.description ?? '', is_active: t.is_active });
    };

    return (
        <AppLayout>
            <Head title="Jenis Iuran" />
            <PageHeader title="Jenis iuran" description="Iuran bulanan, iuran per pertemuan, dan iuran kegiatan. Setiap pembayaran masuk ke buku kas pada kategori yang dipilih." />

            <form onSubmit={submit} noValidate>
                <Card className="mb-6 max-w-3xl p-5">
                    <h2 className="text-base font-bold">{editing ? `Ubah ${editing.name}` : 'Tambah jenis iuran'}</h2>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <Field label="Nama" htmlFor="t_name" error={f.errors.name}>
                            <Input id="t_name" value={f.data.name} onChange={(e) => f.setData('name', e.target.value)} placeholder="Iuran bulanan anggota" />
                        </Field>
                        <Field label="Jenis" htmlFor="t_kind" error={f.errors.kind} hint={editing ? 'Tidak dapat diubah setelah dibuat.' : undefined}>
                            <Select id="t_kind" value={f.data.kind} disabled={!!editing} onChange={(e) => f.setData('kind', e.target.value)}>
                                {Object.entries(kinds).map(([k, v]) => (
                                    <option key={k} value={k}>
                                        {v}
                                    </option>
                                ))}
                            </Select>
                        </Field>
                        <Field label="Nominal bawaan (Rp)" htmlFor="t_amount" error={f.errors.default_amount} hint={f.data.default_amount ? rupiah(Number(f.data.default_amount)) : 'Dapat diubah saat menerbitkan tagihan.'}>
                            <Input id="t_amount" type="number" min="0" value={f.data.default_amount} onChange={(e) => f.setData('default_amount', e.target.value)} />
                        </Field>
                        <Field label="Masuk ke kategori kas" htmlFor="t_cat" error={f.errors.finance_category_id}>
                            <Select id="t_cat" value={f.data.finance_category_id} onChange={(e) => f.setData('finance_category_id', e.target.value)}>
                                <option value="">Pilih kategori kas masuk</option>
                                {categories.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.name}
                                    </option>
                                ))}
                            </Select>
                        </Field>
                        <div className="sm:col-span-2">
                            <Field label="Keterangan (opsional)" htmlFor="t_desc" error={f.errors.description}>
                                <textarea id="t_desc" rows={2} value={f.data.description} onChange={(e) => f.setData('description', e.target.value)} className={inputCls} />
                            </Field>
                        </div>
                    </div>
                    <label className="mt-4 flex items-center gap-2 text-sm">
                        <input type="checkbox" checked={f.data.is_active} onChange={(e) => f.setData('is_active', e.target.checked)} className="h-4 w-4 rounded border-[#CBD2DC] text-[#B3202A] focus:ring-[#B3202A]" />
                        Aktif (bisa dipakai menerbitkan tagihan)
                    </label>
                    <div className="mt-5 flex gap-2">
                        <Button type="submit" disabled={f.processing}>
                            {editing ? 'Simpan perubahan' : 'Tambahkan'}
                        </Button>
                        {editing && (
                            <Button variant="secondary" onClick={reset}>
                                Batal
                            </Button>
                        )}
                    </div>
                </Card>
            </form>

            <div className="space-y-4">
                {types.length === 0 && <p className="rounded-lg border border-dashed border-[#CBD2DC] bg-white px-6 py-10 text-center text-sm text-[#5B6779]">Belum ada jenis iuran.</p>}
                {types.map((t) => (
                    <Card key={t.id} className="p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <h3 className="text-base font-bold">{t.name}</h3>
                                <p className="mt-0.5 text-sm tabular-nums text-[#5B6779]">
                                    {t.kind_label} · {rupiah(t.default_amount)} · kas: {t.category}
                                </p>
                                {t.description && <p className="mt-1 text-xs text-[#5B6779]">{t.description}</p>}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                <Badge tone={t.is_active ? 'green' : 'neutral'}>{t.is_active ? 'Aktif' : 'Nonaktif'}</Badge>
                                <Badge>{t.billings_count} tagihan</Badge>
                                <Button size="sm" variant="secondary" onClick={() => setOpen(open === t.id ? null : t.id)}>
                                    Pembebasan ({t.exemptions.length})
                                </Button>
                                <Button size="sm" variant="secondary" onClick={() => edit(t)}>
                                    Ubah
                                </Button>
                                <Button size="sm" variant="danger" onClick={() => window.confirm(`Hapus ${t.name}?`) && router.delete(`/dues/types/${t.id}`, keep)}>
                                    Hapus
                                </Button>
                            </div>
                        </div>
                        {open === t.id && <Exemptions type={t} members={members} />}
                    </Card>
                ))}
            </div>
        </AppLayout>
    );
}
