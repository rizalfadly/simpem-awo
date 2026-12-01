import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { chargeTone } from '@/Components/dues';
import { Badge, Card, PageHeader } from '@/Components/ui';
import { rupiah } from '@/lib/format';

export default function Mine({ charges, totals }) {
    return (
        <AppLayout>
            <Head title="Iuran Saya" />
            <PageHeader title="Iuran saya" description="Tagihan dan riwayat pembayaran iuran Anda. Pembayaran dicatat oleh bendahara; hubungi bendahara bila ada yang tidak sesuai." />

            <dl className="mb-6 grid divide-y divide-[#DDE2E9] overflow-hidden rounded-lg border border-[#DDE2E9] bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="px-6 py-4">
                    <dt className="text-sm text-[#5B6779]">Belum dibayar</dt>
                    <dd className="mt-1 text-3xl font-extrabold tabular-nums">{rupiah(totals.outstanding)}</dd>
                </div>
                <div className="px-6 py-4">
                    <dt className="text-sm text-[#5B6779]">Lewat jatuh tempo</dt>
                    <dd className={`mt-1 text-3xl font-extrabold tabular-nums ${totals.overdue > 0 ? 'text-[#B3202A]' : ''}`}>{rupiah(totals.overdue)}</dd>
                    {totals.overdue_count > 0 && <dd className="text-xs text-[#8F1B24]">{totals.overdue_count} tagihan</dd>}
                </div>
            </dl>

            {charges.length === 0 ? (
                <p className="rounded-lg border border-dashed border-[#CBD2DC] bg-white px-6 py-12 text-center text-sm text-[#5B6779]">Belum ada tagihan iuran untuk Anda.</p>
            ) : (
                <ul className="space-y-3">
                    {charges.map((c) => (
                        <li key={c.id}>
                            <Card className="p-4">
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div>
                                        <p className="text-sm font-bold">{c.label}</p>
                                        <p className="text-xs text-[#5B6779]">
                                            {c.type} · jatuh tempo <span className="tabular-nums">{c.due_date}</span>
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <Badge tone={c.overdue ? 'red' : chargeTone[c.status]}>{c.overdue ? 'Menunggak' : c.status_label}</Badge>
                                        <p className="mt-1 text-sm font-semibold tabular-nums">{rupiah(c.amount)}</p>
                                    </div>
                                </div>
                                {c.outstanding > 0 && c.paid > 0 && <p className="mt-1 text-xs tabular-nums text-[#5B6779]">Sudah dibayar {rupiah(c.paid)}, sisa {rupiah(c.outstanding)}</p>}
                                {c.waived_reason && <p className="mt-1 text-xs text-[#5B6779]">Dibebaskan: {c.waived_reason}</p>}
                                {c.payments.length > 0 && (
                                    <ul className="mt-2 border-t border-[#EEF1F5] pt-2 text-xs text-[#3B4658]">
                                        {c.payments.map((p) => (
                                            <li key={p.id} className="tabular-nums">
                                                {p.paid_on} · {rupiah(p.amount)} · {p.method}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </Card>
                        </li>
                    ))}
                </ul>
            )}
        </AppLayout>
    );
}
