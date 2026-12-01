import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Button, Card, Input, PageHeader, Select } from '@/Components/ui';
import { rupiah } from '@/lib/format';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const cell = {
    paid: { text: 'Lunas', cls: 'bg-[#E1F3E8] text-[#1E6B3C]' },
    partial: { text: 'Cicil', cls: 'bg-[#FDF0D5] text-[#7A5206]' },
    unpaid: { text: 'Belum', cls: 'bg-[#FBE5E7] text-[#8F1B24]' },
    waived: { text: 'Bebas', cls: 'bg-[#E9EDF2] text-[#3B4658]' },
};

export default function Recap({ year, type, types, rows, matrix, totals }) {
    const [y, setY] = useState(String(year));
    const go = (patch) => {
        const next = { year: y, type, ...patch };
        Object.keys(next).forEach((k) => (next[k] === '' || next[k] == null) && delete next[k]);
        router.get('/dues/recap', next, { preserveState: true, replace: true });
    };
    const exportUrl = `/dues/recap/export?year=${year}${type ? `&type=${type}` : ''}`;

    return (
        <AppLayout>
            <Head title="Rekap Iuran" />
            <PageHeader
                title="Rekap pembayaran iuran"
                description="Ringkasan tagihan dan pembayaran per tahun. Untuk iuran bulanan, tersedia matriks anggota x bulan."
                actions={
                    <a href={exportUrl} className="inline-flex rounded-md border border-[#CBD2DC] bg-white px-3.5 py-2 text-sm font-semibold hover:bg-[#F2F4F7]">
                        Unduh CSV
                    </a>
                }
            />

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    go({});
                }}
                className="mb-6 flex flex-wrap gap-3"
            >
                <Input type="number" value={y} onChange={(e) => setY(e.target.value)} aria-label="Tahun" className="w-28" />
                <Select value={type} onChange={(e) => go({ type: e.target.value })} aria-label="Jenis iuran" className="w-60">
                    <option value="">Semua jenis iuran</option>
                    {types.map((t) => (
                        <option key={t.id} value={t.id}>
                            {t.name} ({t.kind === 'monthly' ? 'bulanan' : t.kind === 'per_meeting' ? 'pertemuan' : 'kegiatan'})
                        </option>
                    ))}
                </Select>
                <Button type="submit" variant="secondary">
                    Terapkan
                </Button>
            </form>

            <dl className="mb-6 grid divide-y divide-[#DDE2E9] overflow-hidden rounded-lg border border-[#DDE2E9] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {[
                    ['Seharusnya terkumpul', totals.expected],
                    ['Sudah terkumpul', totals.collected],
                    ['Belum terkumpul', totals.outstanding],
                ].map(([label, value]) => (
                    <div key={label} className="px-5 py-4">
                        <dt className="text-sm text-[#5B6779]">{label}</dt>
                        <dd className="mt-1 text-xl font-extrabold tabular-nums">{rupiah(value)}</dd>
                    </div>
                ))}
            </dl>

            <Card className="mb-6 overflow-x-auto">
                <h2 className="border-b border-[#DDE2E9] px-4 py-3 text-base font-bold">Per tagihan</h2>
                {rows.length === 0 ? (
                    <p className="px-4 py-10 text-center text-sm text-[#5B6779]">Belum ada tagihan pada {year}.</p>
                ) : (
                    <table className="w-full min-w-[720px] text-left text-sm">
                        <thead className="border-b border-[#EEF1F5] text-xs text-[#5B6779]">
                            <tr>
                                <th className="px-4 py-2.5 font-semibold">Tagihan</th>
                                <th className="px-3 py-2.5 font-semibold">Jatuh tempo</th>
                                <th className="px-3 py-2.5 text-right font-semibold">Lunas</th>
                                <th className="px-3 py-2.5 text-right font-semibold">Terkumpul</th>
                                <th className="px-4 py-2.5 text-right font-semibold">Belum</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#EEF1F5]">
                            {rows.map((r) => (
                                <tr key={r.id}>
                                    <td className="px-4 py-3">
                                        <Link href={`/dues/billings/${r.id}`} className="font-semibold hover:underline">
                                            {r.label}
                                        </Link>
                                        <div className="text-xs text-[#5B6779]">{r.type}</div>
                                    </td>
                                    <td className="px-3 py-3 tabular-nums">{r.due_date}</td>
                                    <td className="px-3 py-3 text-right tabular-nums">
                                        {r.paid}/{r.charges}
                                    </td>
                                    <td className="px-3 py-3 text-right tabular-nums">{rupiah(r.collected)}</td>
                                    <td className="px-4 py-3 text-right tabular-nums">{rupiah(r.outstanding)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </Card>

            {matrix && (
                <Card className="overflow-x-auto">
                    <h2 className="border-b border-[#DDE2E9] px-4 py-3 text-base font-bold">Matriks pembayaran bulanan {year}</h2>
                    {matrix.length === 0 ? (
                        <p className="px-4 py-10 text-center text-sm text-[#5B6779]">Belum ada tagihan bulanan pada {year}.</p>
                    ) : (
                        <table className="w-full min-w-[900px] text-left text-xs">
                            <thead className="border-b border-[#EEF1F5] text-[#5B6779]">
                                <tr>
                                    <th className="sticky left-0 bg-white px-4 py-2.5 font-semibold">Anggota</th>
                                    {MONTHS.map((m) => (
                                        <th key={m} className="px-1.5 py-2.5 text-center font-semibold">
                                            {m}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#EEF1F5]">
                                {matrix.map((r) => (
                                    <tr key={r.number}>
                                        <td className="sticky left-0 bg-white px-4 py-2 text-sm font-semibold">{r.name}</td>
                                        {MONTHS.map((_, i) => {
                                            const c = r.cells[i + 1];
                                            return (
                                                <td key={i} className="px-1.5 py-2 text-center">
                                                    {c ? <span className={`inline-block rounded px-1.5 py-0.5 font-semibold ${cell[c.status].cls}`}>{cell[c.status].text}</span> : <span className="text-[#CBD2DC]">-</span>}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </Card>
            )}
            {!matrix && type === '' && <p className="text-xs text-[#8A94A4]">Pilih satu jenis iuran bulanan untuk menampilkan matriks anggota x bulan.</p>}
        </AppLayout>
    );
}
