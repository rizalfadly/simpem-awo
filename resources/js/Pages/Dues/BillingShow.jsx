import { Head, Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import PayForm from '@/Components/PayForm';
import { chargeTone } from '@/Components/dues';
import { Badge, Button, Card, Select } from '@/Components/ui';
import { rupiah } from '@/lib/format';

const keep = { preserveScroll: true };

export default function BillingShow({ billing: b, charges, stats, can, methods }) {
    const [selected, setSelected] = useState([]);
    const [payingId, setPayingId] = useState(null);
    const bulk = useForm({ charge_ids: [], paid_on: new Date().toLocaleDateString('en-CA'), method: 'cash' });
    const open = charges.filter((c) => c.outstanding > 0);
    const pct = stats.expected > 0 ? Math.min(100, Math.round((stats.collected / stats.expected) * 100)) : 0;

    const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
    const toggleAll = () => setSelected(selected.length === open.length ? [] : open.map((c) => c.id));
    const submitBulk = (e) => {
        e.preventDefault();
        if (!window.confirm(`Catat lunas untuk ${selected.length} anggota? Masing-masing menjadi satu transaksi kas masuk.`)) return;
        router.post(`/dues/billings/${b.id}/pay-selected`, { ...bulk.data, charge_ids: selected }, { ...keep, onSuccess: () => setSelected([]) });
    };

    return (
        <AppLayout>
            <Head title={b.label} />

            <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <Link href="/dues/billings" className="text-xs font-semibold text-[#5B6779] hover:underline">
                        Tagihan iuran
                    </Link>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight">{b.label}</h1>
                    <p className="mt-1 text-sm text-[#5B6779]">
                        {b.type} · {rupiah(b.amount)} per anggota · jatuh tempo <span className="tabular-nums">{b.due_date}</span>
                        {b.past_due && <span className="ml-1 font-semibold text-[#B3202A]">(sudah lewat)</span>}
                    </p>
                    {(b.period || b.occasion_date || b.activity) && (
                        <p className="text-xs text-[#8A94A4]">{[b.period && `Bulan ${b.period}`, b.occasion_date && `Tanggal ${b.occasion_date}`, b.activity].filter(Boolean).join(' · ')}</p>
                    )}
                </div>
                <div className="flex flex-wrap gap-2">
                    {can.sync && (
                        <Button variant="secondary" onClick={() => window.confirm('Tambahkan anggota aktif yang belum tertagih (mis. anggota baru)?') && router.post(`/dues/billings/${b.id}/sync`, {}, keep)}>
                            Tambahkan anggota baru
                        </Button>
                    )}
                    {can.delete && (
                        <Button variant="danger" onClick={() => window.confirm('Hapus tagihan ini beserta seluruh tagihan anggotanya?') && router.delete(`/dues/billings/${b.id}`)}>
                            Hapus tagihan
                        </Button>
                    )}
                </div>
            </div>

            <Card className="mb-6 p-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <p className="text-sm text-[#5B6779]">Terkumpul</p>
                        <p className="text-3xl font-extrabold tabular-nums tracking-tight">{rupiah(stats.collected)}</p>
                        <p className="text-xs text-[#5B6779]">dari {rupiah(stats.expected)} · {stats.paid} dari {stats.total} anggota lunas</p>
                    </div>
                    <p className="text-2xl font-extrabold tabular-nums">{pct}%</p>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#E9EDF2]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`Terkumpul ${pct} persen`}>
                    <div className="h-full rounded-full bg-[#1E6B3C]" style={{ width: `${pct}%` }} />
                </div>
            </Card>

            {can.pay && selected.length > 0 && (
                <form onSubmit={submitBulk} className="mb-6 flex flex-wrap items-end gap-3 rounded-lg border border-[#16202E] bg-white p-4">
                    <p className="text-sm font-semibold">{selected.length} anggota dipilih</p>
                    <label className="text-xs font-semibold text-[#3B4658]">
                        Tanggal bayar
                        <input type="date" max={new Date().toLocaleDateString('en-CA')} value={bulk.data.paid_on} onChange={(e) => bulk.setData('paid_on', e.target.value)} className="mt-1 block rounded-md border border-[#CBD2DC] px-2.5 py-1.5 text-sm" />
                    </label>
                    <label className="text-xs font-semibold text-[#3B4658]">
                        Cara bayar
                        <Select value={bulk.data.method} onChange={(e) => bulk.setData('method', e.target.value)} className="mt-1 w-36 py-1.5">
                            {Object.entries(methods).map(([k, v]) => (
                                <option key={k} value={k}>
                                    {v}
                                </option>
                            ))}
                        </Select>
                    </label>
                    <Button type="submit">Catat lunas</Button>
                    <Button variant="secondary" onClick={() => setSelected([])}>
                        Batal pilih
                    </Button>
                </form>
            )}

            <Card className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left text-sm">
                    <thead className="border-b border-[#DDE2E9] text-xs text-[#5B6779]">
                        <tr>
                            {can.pay && (
                                <th className="w-10 px-4 py-3">
                                    <input type="checkbox" aria-label="Pilih semua yang belum lunas" checked={open.length > 0 && selected.length === open.length} onChange={toggleAll} className="h-4 w-4 rounded border-[#CBD2DC] text-[#B3202A] focus:ring-[#B3202A]" />
                                </th>
                            )}
                            <th className="px-3 py-3 font-semibold">Anggota</th>
                            <th className="px-3 py-3 text-right font-semibold">Tagihan</th>
                            <th className="px-3 py-3 text-right font-semibold">Dibayar</th>
                            <th className="px-3 py-3 font-semibold">Status</th>
                            <th className="px-4 py-3" />
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EEF1F5]">
                        {charges.map((c) => (
                            <tr key={c.id} className="align-top">
                                {can.pay && (
                                    <td className="px-4 py-3">
                                        {c.outstanding > 0 && <input type="checkbox" aria-label={`Pilih ${c.member}`} checked={selected.includes(c.id)} onChange={() => toggle(c.id)} className="h-4 w-4 rounded border-[#CBD2DC] text-[#B3202A] focus:ring-[#B3202A]" />}
                                    </td>
                                )}
                                <td className="px-3 py-3">
                                    <p className="font-semibold">{c.member}</p>
                                    <p className="text-xs tabular-nums text-[#5B6779]">{c.number}</p>
                                    {c.payments.length > 0 && (
                                        <ul className="mt-1.5 space-y-0.5 text-xs text-[#3B4658]">
                                            {c.payments.map((p) => (
                                                <li key={p.id}>
                                                    {rupiah(p.amount)} · {p.paid_on} · {p.method}
                                                    {p.reference ? ` · ${p.reference}` : ''}
                                                    {can.pay && p.can_void && (
                                                        <button type="button" onClick={() => window.confirm('Batalkan pembayaran ini? Transaksi kasnya ikut dihapus.') && router.delete(`/dues/payments/${p.id}`, keep)} className="ml-2 font-semibold text-[#B3202A] hover:underline">
                                                            Batalkan
                                                        </button>
                                                    )}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                    {payingId === c.id && <PayForm charge={c} methods={methods} onDone={() => setPayingId(null)} />}
                                </td>
                                <td className="px-3 py-3 text-right tabular-nums">{rupiah(c.amount)}</td>
                                <td className="px-3 py-3 text-right tabular-nums">{rupiah(c.paid)}</td>
                                <td className="px-3 py-3">
                                    <Badge tone={c.overdue ? 'red' : chargeTone[c.status]}>{c.overdue ? 'Menunggak' : c.status_label}</Badge>
                                    {c.waived_reason && <p className="mt-1 text-xs text-[#5B6779]">{c.waived_reason}</p>}
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex justify-end gap-1.5">
                                        {can.pay && c.outstanding > 0 && payingId !== c.id && (
                                            <Button size="sm" onClick={() => setPayingId(c.id)}>
                                                Catat bayar
                                            </Button>
                                        )}
                                        {can.manage && c.outstanding > 0 && (
                                            <Button
                                                size="sm"
                                                variant="secondary"
                                                onClick={() => {
                                                    const reason = window.prompt(`Alasan membebaskan sisa tagihan ${c.member} (wajib):`);
                                                    if (reason) router.post(`/dues/charges/${c.id}/waive`, { reason }, keep);
                                                }}
                                            >
                                                Bebaskan
                                            </Button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Card>
        </AppLayout>
    );
}
