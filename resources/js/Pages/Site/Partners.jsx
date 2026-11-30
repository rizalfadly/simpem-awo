import { Link, usePage } from '@inertiajs/react';
import PublicLayout, { Section } from '@/Components/PublicLayout';
import { Empty, PartnerCard } from '@/Components/SiteCards';
import { Pagination, cx } from '@/Components/ui';

export default function Partners({ partners, types, type }) {
    const { site } = usePage().props;
    const siteName = site?.name || 'Arek Wetan Organizer';
    const items = partners?.data ?? [];
    const activeType = type ?? '';
    const totalPartners = typeof partners?.total === 'number' ? partners.total : items.length;

    const tab = (href, label, on) => (
        <Link
            key={label}
            href={href}
            aria-current={on ? 'page' : undefined}
            className={cx(
                'border px-3.5 py-1.5 font-mono text-xs font-black tracking-wider uppercase transition',
                on
                    ? 'border-[#111214] bg-[#FF5C00] text-white'
                    : 'border-[#CBD2DC] bg-white text-[#374151] hover:border-[#FF5C00] hover:text-[#FF5C00]',
            )}
        >
            {label}
        </Link>
    );

    return (
        <PublicLayout title="Mitra & UMKM">
            {/* Header Banner Modular Grid + Filter Tipe Mitra */}
            <section className="relative overflow-hidden border-b border-[#CBD2DC] bg-[#ECEEF2] text-[#111214]">
                <div className="awo-hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

                {site?.hero && (
                    <img
                        src={site.hero}
                        alt=""
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-multiply"
                    />
                )}

                <div className="relative mx-auto max-w-6xl border-x border-[#CBD2DC]">
                    <div className="relative flex flex-col justify-between gap-6 px-4 py-12 sm:px-6 sm:py-16 lg:flex-row lg:items-end">
                        <span className="pointer-events-none absolute left-3 top-3 h-2 w-2 bg-[#FF5C00]" aria-hidden="true" />
                        <span className="pointer-events-none absolute right-3 top-3 h-2 w-2 bg-[#FF5C00]" aria-hidden="true" />

                        <div>
                            <div className="inline-flex items-center gap-2 border border-[#111214] bg-white px-3 py-1 font-mono text-[11px] font-black tracking-widest text-[#111214] uppercase">
                                <span className="h-2 w-2 bg-[#FF5C00]" />
                                <span>Kolaborasi &amp; Ekosistem</span>
                            </div>

                            <h1 className="mt-4 text-4xl font-black leading-[0.96] tracking-tighter text-[#111214] uppercase sm:text-6xl">
                                Mitra &amp; UMKM
                            </h1>

                            <p className="mt-3 max-w-2xl font-mono text-xs font-bold leading-relaxed text-[#374151] sm:text-sm">
                                UMKM binaan, sponsor, dan lembaga yang bekerja sama dengan {siteName}.
                            </p>

                            <div className="mt-6 flex flex-wrap gap-2" role="navigation" aria-label="Filter tipe mitra">
                                {tab('/mitra', 'Semua', activeType === '')}
                                {Object.entries(types ?? {}).map(([k, v]) =>
                                    tab(`/mitra?type=${k}`, v, activeType === String(k)),
                                )}
                            </div>
                        </div>

                        <div className="awo-brutal-box shrink-0 bg-white px-5 py-3.5">
                            <span className="block font-mono text-[10px] font-black tracking-widest text-[#6B7280] uppercase">
                                Mitra Terdaftar
                            </span>
                            <span className="mt-0.5 block font-mono text-2xl font-black tabular-nums text-[#FF5C00]">
                                {totalPartners}
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Grid Daftar Mitra */}
            <Section className="py-10">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#CBD2DC] pb-3">
                    <div className="flex items-center gap-2.5">
                        <span className="h-3.5 w-3.5 bg-[#FF5C00]" aria-hidden="true" />
                        <h2 className="font-mono text-lg font-black tracking-tight text-[#FF5C00] uppercase sm:text-xl">
                            {activeType ? `Kategori: ${types?.[activeType] ?? activeType}` : 'Semua Mitra & UMKM'}
                        </h2>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="border border-[#CBD2DC] bg-white px-3 py-1 font-mono text-xs font-black tabular-nums text-[#111214] uppercase">
                            [{totalPartners} MITRA]
                        </span>
                        <Link
                            href="/kontak"
                            className="font-mono text-xs font-black tracking-wider text-[#111214] uppercase transition hover:text-[#FF5C00]"
                        >
                            Ajukan Kemitraan →
                        </Link>
                    </div>
                </div>

                {items.length === 0 ? (
                    <div className="awo-brutal-box bg-white px-6 py-10 text-center font-mono text-xs font-bold text-[#4B5563] sm:text-sm">
                        <Empty>Belum ada mitra yang ditampilkan.</Empty>
                    </div>
                ) : (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((p) => (
                            <div
                                key={p.slug}
                                className="flex flex-col justify-between overflow-hidden border border-[#CBD2DC] bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[#FF5C00]"
                            >
                                <div>
                                    <PartnerCard p={p} />
                                </div>

                                <div className="flex items-center justify-between border-t border-[#CBD2DC] bg-[#F9FAFB] px-4 py-2.5 font-mono text-[11px] font-black uppercase">
                                    <span className="truncate text-[#4B5563]">
                                        {p?.city || p?.sector || p?.type_label || 'Mitra Resmi'}
                                    </span>
                                    <Link
                                        href={`/mitra/${p.slug}`}
                                        className="shrink-0 text-[#D9480F] transition hover:text-[#FF5C00]"
                                    >
                                        Katalog &amp; Harga →
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {partners?.links && (
                    <div className="mt-8">
                        <Pagination links={partners.links} />
                    </div>
                )}
            </Section>
        </PublicLayout>
    );
}