import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Badge, Button, Card, PageHeader, Pagination, Select } from '@/Components/ui';
import { rupiah } from '@/lib/format';

export default function Arrears({ rows, scope, type, summary, types }) {
    const [open, setOpen] = useState(null);
    const apply = (patch) => {
        const next = { scope, type, ...patch };
        Object.keys(next).forEach((k) => (next[k] === '' || next[k] == null) && delete next[k]);
        router.get('/dues/arrears', next, { preserveState: true, replace: true });
    };

    return (
        <AppLayout>
            <Head title="Tunggakan Iuran" />
            <PageHeader title="Tunggakan iuran" description={scope === 'overdue' ? 'Anggota yang punya tagihan lewat jatuh tempo dan belum lunas.' : 'Seluruh tagihan belum lunas, termasuk yang belum jatuh tempo.'} />

            <dl className="mb-6 grid divide-y divide-[#DDE2E9] overflow-hidden rounded-lg border border-[#DDE2E9] bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="px-6 py-4">
                    <dt className="text-sm text-[#5B6779]">Anggota menunggak</dt>
                    <dd className="mt-1 text-3xl font-extrabold tabular-nums">{summary.members}</dd>
                </div>
                <div className="px-6 py-4">
                    <dt className="text-sm text-[#5B6779]">Total tunggakan</dt>
                    <dd className="mt-1 text-3xl font-extrabold tabular-nums">{rupiah(summary.outstanding)}</dd>
                </div>
            </dl>

            <Card>
                <div className="flex flex-wrap gap-3 border-b border-[#DDE2E9] p-4">
                    <Select value={scope} onChange={(e) => apply({ scope: e.target.value })} aria-label="Cakupan" className="w-64">
                        <option value="overdue">Hanya yang lewat jatuh tempo</option>
                        <option value="outstanding">Semua yang belum lunas</option>
                    </Select>
                    <Select value={type} onChange={(e) => apply({ type: e.target.value })} aria-label="Jenis iuran" className="w-56">
                        <option value="">Semua jenis iuran</option>
                        {types.map((t) => (
                            <option key={t.id} value={t.id}>
                                {t.name}
                            </option>
                        ))}
                    </Select>
                </div>

                {rows.data.length === 0 ? (
                    <p className="px-4 py-12 text-center text-sm text-[#5B6779]">Tidak ada tunggakan. 🎉</p>
                ) : (
                    <ul className="divide-y divide-[#EEF1F5]">
                        {rows.data.map((r) => (
                            <li key={r.member_id} className="px-5 py-4">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <div>
                                        <Link href={`/members/${r.member_id}`} className="text-sm font-bold hover:underline">
                                            {r.name}
                                        </Link>
                                        <p className="text-xs text-[#5B6779]">
                                            <span className="tabular-nums">{r.number}</span> · {r.count} tagihan · tertua jatuh tempo {r.oldest}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Badge tone="red">{rupiah(r.outstanding)}</Badge>
                                        <Button size="sm" variant="secondary" onClick={() => setOpen(open === r.member_id ? null : r.member_id)}>
                                            {open === r.member_id ? 'Tutup' : 'Rincian'}
                                        </Button>
                                    </div>
                                </div>
                                {open === r.member_id && (
                                    <ul className="mt-3 divide-y divide-[#EEF1F5] rounded-md bg-[#F7F8FA] px-3 text-sm">
                                        {r.charges.map((c) => (
                                            <li key={c.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                                                <Link href={`/dues/billings/${c.billing_id}`} className="font-semibold hover:underline">
                                                    {c.label}
                                                </Link>
                                                <span className="text-xs tabular-nums text-[#5B6779]">
                                                    jatuh tempo {c.due_date} · {rupiah(c.outstanding)}
                                                    {c.overdue && <span className="ml-1 font-semibold text-[#B3202A]">terlambat</span>}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                )}
                <div className="border-t border-[#DDE2E9]">
                    <Pagination links={rows.links} />
                </div>
            </Card>
        </AppLayout>
    );
}
