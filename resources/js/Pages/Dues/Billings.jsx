import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Badge, Button, Card, Input, PageHeader, Pagination, Select } from '@/Components/ui';
import { rupiah } from '@/lib/format';

export default function Billings({ billings, filters, types, can }) {
    const [q, setQ] = useState(filters.q ?? '');
    const [year, setYear] = useState(filters.year ?? '');
    const apply = (patch = {}) => {
        const next = { q, year, type: filters.type, ...patch };
        Object.keys(next).forEach((k) => (next[k] === '' || next[k] == null) && delete next[k]);
        router.get('/dues/billings', next, { preserveState: true, replace: true });
    };

    return (
        <AppLayout>
            <Head title="Tagihan Iuran" />
            <PageHeader
                title="Tagihan iuran"
                description="Penerbitan tagihan iuran bulanan, per pertemuan, dan kegiatan, beserta perkembangan pembayarannya."
                actions={can.manage && <Button href="/dues/billings/create">Terbitkan tagihan</Button>}
            />

            <Card>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        apply();
                    }}
                    className="flex flex-wrap gap-3 border-b border-[#DDE2E9] p-4"
                >
                    <Input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama tagihan" aria-label="Cari tagihan" className="min-w-52 flex-1" />
                    <Select value={filters.type} onChange={(e) => apply({ type: e.target.value })} aria-label="Filter jenis" className="w-52">
                        <option value="">Semua jenis</option>
                        {types.map((t) => (
                            <option key={t.id} value={t.id}>
                                {t.name}
                            </option>
                        ))}
                    </Select>
                    <Input type="number" value={year} onChange={(e) => setYear(e.target.value)} placeholder="Tahun" aria-label="Tahun jatuh tempo" className="w-28" />
                    <Button type="submit" variant="secondary">
                        Terapkan
                    </Button>
                </form>

                {billings.data.length === 0 ? (
                    <p className="px-4 py-12 text-center text-sm text-[#5B6779]">Belum ada tagihan.</p>
                ) : (
                    <ul className="divide-y divide-[#EEF1F5]">
                        {billings.data.map((b) => {
                            const pct = b.expected > 0 ? Math.min(100, Math.round((b.collected / b.expected) * 100)) : 0;
                            return (
                                <li key={b.id}>
                                    <Link href={`/dues/billings/${b.id}`} className="block px-5 py-4 hover:bg-[#F7F8FA]">
                                        <div className="flex flex-wrap items-start justify-between gap-2">
                                            <div>
                                                <p className="text-sm font-bold">{b.label}</p>
                                                <p className="text-xs text-[#5B6779]">
                                                    {b.type} · jatuh tempo <span className="tabular-nums">{b.due_date}</span> · {rupiah(b.amount)} per anggota
                                                </p>
                                            </div>
                                            <div className="flex gap-1.5">
                                                <Badge tone="green">
                                                    {b.paid}/{b.charges} lunas
                                                </Badge>
                                                {b.past_due && b.open > 0 && <Badge tone="red">{b.open} menunggak</Badge>}
                                            </div>
                                        </div>
                                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#E9EDF2]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`Terkumpul ${pct} persen`}>
                                            <div className="h-full rounded-full bg-[#1E6B3C]" style={{ width: `${pct}%` }} />
                                        </div>
                                        <p className="mt-1.5 text-xs tabular-nums text-[#5B6779]">
                                            Terkumpul {rupiah(b.collected)} dari {rupiah(b.expected)} ({pct}%)
                                        </p>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                )}
                <div className="border-t border-[#DDE2E9]">
                    <Pagination links={billings.links} />
                </div>
            </Card>
        </AppLayout>
    );
}
