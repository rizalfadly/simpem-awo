import { Link, usePage } from '@inertiajs/react';
import PublicLayout, { Section } from '@/Components/PublicLayout';
import { Badge, Card } from '@/Components/ui';
import { rupiah } from '@/lib/format';

export default function Partner({ partner: p, products = [], promotions = [] }) {
    const { site } = usePage().props;
    const siteName = site?.name || 'Arek Wetan Organizer';
    const igHandle = p?.instagram ? p.instagram.replace(/^@/, '') : '';

    return (
        <PublicLayout title={p.name}>
            {/* Header Banner Profil Mitra */}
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
                    <div className="relative px-4 py-10 sm:px-6 sm:py-14">
                        <span className="pointer-events-none absolute left-3 top-3 h-2 w-2 bg-[#FF5C00]" aria-hidden="true" />
                        <span className="pointer-events-none absolute right-3 top-3 h-2 w-2 bg-[#FF5C00]" aria-hidden="true" />

                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <Link
                                href="/mitra"
                                className="inline-flex items-center gap-1.5 border border-[#111214] bg-white px-3 py-1 font-mono text-[11px] font-black tracking-wider text-[#111214] uppercase transition hover:border-[#FF5C00] hover:text-[#FF5C00]"
                            >
                                <span aria-hidden="true">←</span>
                                <span>Mitra &amp; UMKM</span>
                            </Link>

                            <span className="border border-[#CBD2DC] bg-white px-3 py-1 font-mono text-[10px] font-black tracking-widest text-[#374151] uppercase">
                                {siteName} // Verified Partner
                            </span>
                        </div>

                        <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                                {p?.logo_full ? (
                                    <img
                                        src={p.logo_full}
                                        alt={p.name}
                                        className="awo-brutal-box h-24 w-24 shrink-0 bg-white object-cover"
                                    />
                                ) : (
                                    <span className="awo-brutal-box flex h-24 w-24 shrink-0 items-center justify-center bg-white font-mono text-4xl font-black text-[#FF5C00]">
                                        {p?.name?.slice(0, 1).toUpperCase() || 'M'}
                                    </span>
                                )}

                                <div className="min-w-0">
                                    <h1 className="text-3xl font-black leading-[1.02] tracking-tighter text-[#111214] uppercase sm:text-5xl">
                                        {p.name}
                                    </h1>
                                    <div className="mt-3 flex flex-wrap gap-1.5">
                                        {p?.type_label && <Badge>{p.type_label}</Badge>}
                                        {p?.sector && <Badge tone="neutral">{p.sector}</Badge>}
                                        {p?.city && <Badge tone="neutral">{p.city}</Badge>}
                                    </div>
                                </div>
                            </div>

                            {/* Ringkasan Cepat Katalog & Promo */}
                            <div className="grid grid-cols-2 divide-x divide-[#CBD2DC] border border-[#111214] bg-white sm:w-auto">
                                <div className="px-4 py-2.5">
                                    <span className="block font-mono text-[10px] font-bold text-[#6B7280] uppercase">
                                        Produk
                                    </span>
                                    <span className="font-mono text-lg font-black tabular-nums text-[#111214]">
                                        {products.length}
                                    </span>
                                </div>
                                <div className="px-4 py-2.5">
                                    <span className="block font-mono text-[10px] font-bold text-[#6B7280] uppercase">
                                        Promosi
                                    </span>
                                    <span className="font-mono text-lg font-black tabular-nums text-[#FF5C00]">
                                        {promotions.length}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Detail Informasi Mitra */}
            <Section className="py-10">
                <div className="awo-brutal-box bg-white p-6 sm:p-8">
                    <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#CBD2DC] pb-3">
                        <div className="flex items-center gap-2.5">
                            <span className="h-3.5 w-3.5 bg-[#FF5C00]" aria-hidden="true" />
                            <h2 className="font-mono text-base font-black tracking-tight text-[#FF5C00] uppercase sm:text-lg">
                                Profil &amp; Kanal Mitra
                            </h2>
                        </div>
                    </div>

                    {p?.description && (
                        <p className="max-w-4xl whitespace-pre-line font-mono text-xs leading-relaxed text-[#374151] sm:text-sm">
                            {p.description}
                        </p>
                    )}

                    {(p?.owner_name || p?.public_contact || p?.website || igHandle) && (
                        <dl className="mt-6 grid gap-4 border-t border-[#CBD2DC] pt-6 sm:grid-cols-2 lg:grid-cols-4">
                            {p?.owner_name && (
                                <div className="border border-[#CBD2DC] bg-[#F9FAFB] px-4 py-3">
                                    <dt className="font-mono text-[10px] font-black tracking-widest text-[#6B7280] uppercase">
                                        Pemilik / Pimpinan
                                    </dt>
                                    <dd className="mt-1 font-mono text-xs font-bold text-[#111214] sm:text-sm">
                                        {p.owner_name}
                                    </dd>
                                </div>
                            )}

                            {p?.public_contact && (
                                <div className="border border-[#CBD2DC] bg-[#F9FAFB] px-4 py-3">
                                    <dt className="font-mono text-[10px] font-black tracking-widest text-[#6B7280] uppercase">
                                        Kontak Resmi
                                    </dt>
                                    <dd className="mt-1 font-mono text-xs font-bold tabular-nums text-[#111214] sm:text-sm">
                                        {p.public_contact}
                                    </dd>
                                </div>
                            )}

                            {p?.website && (
                                <div className="border border-[#CBD2DC] bg-[#F9FAFB] px-4 py-3">
                                    <dt className="font-mono text-[10px] font-black tracking-widest text-[#6B7280] uppercase">
                                        Website
                                    </dt>
                                    <dd className="mt-1 font-mono text-xs font-bold">
                                        <a
                                            href={p.website}
                                            target="_blank"
                                            rel="noopener noreferrer nofollow"
                                            className="break-all font-bold text-[#D9480F] transition hover:underline"
                                        >
                                            {p.website} ↗
                                        </a>
                                    </dd>
                                </div>
                            )}

                            {igHandle && (
                                <div className="border border-[#CBD2DC] bg-[#F9FAFB] px-4 py-3">
                                    <dt className="font-mono text-[10px] font-black tracking-widest text-[#6B7280] uppercase">
                                        Instagram
                                    </dt>
                                    <dd className="mt-1 font-mono text-xs font-bold">
                                        <a
                                            href={`https://instagram.com/${igHandle}`}
                                            target="_blank"
                                            rel="noopener noreferrer nofollow"
                                            className="font-bold text-[#D9480F] transition hover:underline"
                                        >
                                            @{igHandle} ↗
                                        </a>
                                    </dd>
                                </div>
                            )}
                        </dl>
                    )}
                </div>
            </Section>

            {/* Promosi Mitra */}
            {promotions.length > 0 && (
                <Section className="pt-2">
                    <div className="mb-6 flex items-center justify-between gap-3 border-b border-[#CBD2DC] pb-3">
                        <div className="flex items-center gap-2.5">
                            <span className="h-3.5 w-3.5 bg-[#FF5C00]" aria-hidden="true" />
                            <h2 className="font-mono text-lg font-black tracking-tight text-[#FF5C00] uppercase sm:text-xl">
                                Promosi Mitra
                            </h2>
                        </div>
                        <span className="border border-[#CBD2DC] bg-white px-3 py-1 font-mono text-xs font-black tabular-nums text-[#111214] uppercase">
                            [{promotions.length} PROMO]
                        </span>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                        {promotions.map((x) => (
                            <Card
                                key={x.id}
                                className="awo-brutal-box border-l-4 border-l-[#FF5C00] bg-white p-5 sm:p-6"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="text-base font-black text-[#111214] uppercase">{x.title}</h3>
                                    {x?.period && (
                                        <span className="shrink-0 border border-[#CBD2DC] bg-[#ECEEF2] px-2.5 py-0.5 font-mono text-[10px] font-black tabular-nums text-[#D9480F] uppercase">
                                            {x.period}
                                        </span>
                                    )}
                                </div>

                                {x?.description && (
                                    <p className="mt-3 font-mono text-xs leading-relaxed text-[#374151] sm:text-sm">
                                        {x.description}
                                    </p>
                                )}

                                {x?.terms && (
                                    <p className="mt-4 border-t border-[#CBD2DC] pt-3 font-mono text-[11px] leading-relaxed text-[#4B5563]">
                                        <span className="font-black text-[#111214] uppercase">S&amp;K:</span> {x.terms}
                                    </p>
                                )}
                            </Card>
                        ))}
                    </div>
                </Section>
            )}

            {/* Katalog Produk & Nominal Harga */}
            {products.length > 0 && (
                <Section className="pt-4">
                    <div className="mb-6 flex items-center justify-between gap-3 border-b border-[#CBD2DC] pb-3">
                        <div className="flex items-center gap-2.5">
                            <span className="h-3.5 w-3.5 bg-[#FF5C00]" aria-hidden="true" />
                            <h2 className="font-mono text-lg font-black tracking-tight text-[#FF5C00] uppercase sm:text-xl">
                                Katalog &amp; Harga Produk
                            </h2>
                        </div>
                        <span className="border border-[#CBD2DC] bg-white px-3 py-1 font-mono text-xs font-black tabular-nums text-[#111214] uppercase">
                            [{products.length} ITEM]
                        </span>
                    </div>

                    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {products.map((x) => {
                            const isAvailable = x?.available !== false;
                            return (
                                <li
                                    key={x.id}
                                    className="group flex flex-col justify-between overflow-hidden border border-[#CBD2DC] bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[#FF5C00]"
                                >
                                    <div>
                                        <div className="aspect-[4/3] overflow-hidden border-b border-[#CBD2DC] bg-[#ECEEF2]">
                                            {x?.photo ? (
                                                <img
                                                    src={x.photo}
                                                    alt={x.name}
                                                    loading="lazy"
                                                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center font-mono text-xs font-black tracking-wider text-[#6B7280] uppercase">
                                                    Tanpa Foto
                                                </div>
                                            )}
                                        </div>

                                        <div className="p-4">
                                            <div className="flex items-start justify-between gap-2">
                                                <h3 className="text-sm font-black leading-snug text-[#111214] transition-colors group-hover:text-[#FF5C00] sm:text-base">
                                                    {x.name}
                                                </h3>
                                                <Badge tone={isAvailable ? 'green' : 'neutral'}>
                                                    {isAvailable ? 'Tersedia' : 'Habis'}
                                                </Badge>
                                            </div>

                                            <div className="mt-2.5 flex flex-wrap items-baseline gap-2 border-y border-[#CBD2DC] bg-[#F9FAFB] px-3 py-2">
                                                <span className="font-mono text-base font-black tabular-nums text-[#D9480F]">
                                                    {x?.price !== null && x?.price !== undefined ? (
                                                        rupiah(x.price)
                                                    ) : (
                                                        <span className="text-xs font-bold text-[#6B7280]">
                                                            Hubungi mitra
                                                        </span>
                                                    )}
                                                </span>
                                                {x?.price_note && (
                                                    <span className="font-mono text-[11px] font-semibold text-[#4B5563]">
                                                        {x.price_note}
                                                    </span>
                                                )}
                                            </div>

                                            {x?.description && (
                                                <p className="mt-2.5 line-clamp-2 font-mono text-xs leading-relaxed text-[#374151]">
                                                    {x.description}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="border-t border-[#CBD2DC] px-4 py-3">
                                        <Link
                                            href="/kontak"
                                            className="inline-flex w-full items-center justify-between font-mono text-[11px] font-black tracking-wider text-[#111214] uppercase transition hover:text-[#FF5C00]"
                                        >
                                            <span>Tanya Detail / Pemesanan</span>
                                            <span aria-hidden="true">→</span>
                                        </Link>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </Section>
            )}
        </PublicLayout>
    );
}