import { Link, usePage } from '@inertiajs/react';
import PublicLayout, { Section } from '@/Components/PublicLayout';
import PageHero from '@/Components/PageHero';
import { rupiah } from '@/lib/format';

export default function Partner({ partner: p, products = [], promotions = [] }) {
    const { site } = usePage().props;
    const siteName = site?.name || 'Arek Wetan Organizer';
    const igHandle = p?.instagram ? p.instagram.replace(/^@/, '') : '';

    return (
        <PublicLayout title={p.name}>
            <PageHero
                backHref="/mitra"
                backLabel="Mitra & UMKM"
                eyebrow={`${siteName} // Verified Partner`}
                title={p.name}
                aside={
                    <div className="awo-brutal-box inline-flex items-center gap-4 rounded-2xl bg-[var(--aw-surface)] px-5 py-3.5">
                        <div>
                            <span className="block font-mono text-[10px] font-black tracking-widest text-[var(--aw-muted)] uppercase">
                                Produk
                            </span>
                            <span className="font-mono text-2xl font-black leading-none tabular-nums text-[var(--aw-ink)]">
                                {products.length}
                            </span>
                        </div>
                        <span className="h-8 w-px opacity-20" style={{ backgroundColor: 'var(--aw-ink)' }} aria-hidden="true" />
                        <div>
                            <span className="block font-mono text-[10px] font-black tracking-widest text-[var(--aw-muted)] uppercase">
                                Promosi
                            </span>
                            <span className="font-mono text-2xl font-black leading-none tabular-nums text-[var(--aw-accent)]">
                                {promotions.length}
                            </span>
                        </div>
                    </div>
                }
            >
                <div className="flex flex-wrap items-center gap-4">
                    {p?.logo_full ? (
                        <img
                            src={p.logo_full}
                            alt={p.name}
                            className="awo-brutal-box h-20 w-20 shrink-0 rounded-2xl bg-[var(--aw-surface)] object-cover sm:h-24 sm:w-24"
                        />
                    ) : (
                        <span className="awo-brutal-box flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[var(--aw-ink)] font-mono text-3xl font-black text-[var(--aw-accent-2)] sm:h-24 sm:w-24">
                            {p?.name?.slice(0, 1).toUpperCase() || 'M'}
                        </span>
                    )}

                    <div className="flex flex-wrap gap-2">
                        {p?.type_label && (
                            <span className="rounded-full bg-[var(--aw-accent-2)] px-3 py-1 font-mono text-xs font-black text-[var(--aw-accent-2-ink)] uppercase">
                                {p.type_label}
                            </span>
                        )}
                        {p?.sector && (
                            <span className="rounded-full border border-[var(--aw-border)] bg-[var(--aw-surface)] px-3 py-1 font-mono text-xs font-bold text-[var(--aw-ink)]">
                                {p.sector}
                            </span>
                        )}
                        {p?.city && (
                            <span className="rounded-full border border-[var(--aw-border)] bg-[var(--aw-surface)] px-3 py-1 font-mono text-xs font-bold text-[var(--aw-ink)]">
                                {p.city}
                            </span>
                        )}
                    </div>
                </div>
            </PageHero>

            <Section className="py-10">
                <div className="awo-brutal-box rounded-2xl bg-[var(--aw-surface)] p-6 sm:p-8">
                    <div
                        className="mb-4 flex items-center gap-2.5 border-b pb-3"
                        style={{ borderColor: 'var(--aw-border)' }}
                    >
                        <span className="h-3 w-3 rounded-sm bg-[var(--aw-accent)]" aria-hidden="true" />
                        <h2 className="text-base font-black tracking-tight text-[var(--aw-ink)] uppercase sm:text-lg">
                            Profil &amp; Kanal Mitra
                        </h2>
                    </div>

                    {p?.description && (
                        <p className="max-w-4xl whitespace-pre-line text-sm leading-relaxed text-[var(--aw-muted)] sm:text-[15px]">
                            {p.description}
                        </p>
                    )}

                    {(p?.owner_name || p?.public_contact || p?.website || igHandle) && (
                        <dl
                            className="mt-6 grid gap-3 border-t pt-6 sm:grid-cols-2 lg:grid-cols-4"
                            style={{ borderColor: 'var(--aw-border)' }}
                        >
                            {p?.owner_name && (
                                <div className="rounded-xl bg-[var(--aw-surface-alt)] px-4 py-3">
                                    <dt className="font-mono text-[10px] font-black tracking-widest text-[var(--aw-muted)] uppercase">
                                        Pemilik / Pimpinan
                                    </dt>
                                    <dd className="mt-1 text-sm font-bold text-[var(--aw-ink)]">
                                        {p.owner_name}
                                    </dd>
                                </div>
                            )}

                            {p?.public_contact && (
                                <div className="rounded-xl bg-[var(--aw-surface-alt)] px-4 py-3">
                                    <dt className="font-mono text-[10px] font-black tracking-widest text-[var(--aw-muted)] uppercase">
                                        Kontak Resmi
                                    </dt>
                                    <dd className="mt-1 text-sm font-bold tabular-nums text-[var(--aw-ink)]">
                                        {p.public_contact}
                                    </dd>
                                </div>
                            )}

                            {p?.website && (
                                <div className="rounded-xl bg-[var(--aw-surface-alt)] px-4 py-3">
                                    <dt className="font-mono text-[10px] font-black tracking-widest text-[var(--aw-muted)] uppercase">
                                        Website
                                    </dt>
                                    <dd className="mt-1 text-sm font-bold">
                                        <a
                                            href={p.website}
                                            target="_blank"
                                            rel="noopener noreferrer nofollow"
                                            className="break-all text-[var(--aw-accent)] hover:underline"
                                        >
                                            {p.website} ↗
                                        </a>
                                    </dd>
                                </div>
                            )}

                            {igHandle && (
                                <div className="rounded-xl bg-[var(--aw-surface-alt)] px-4 py-3">
                                    <dt className="font-mono text-[10px] font-black tracking-widest text-[var(--aw-muted)] uppercase">
                                        Instagram
                                    </dt>
                                    <dd className="mt-1 text-sm font-bold">
                                        <a
                                            href={`https://instagram.com/${igHandle}`}
                                            target="_blank"
                                            rel="noopener noreferrer nofollow"
                                            className="text-[var(--aw-accent)] hover:underline"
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

            {promotions.length > 0 && (
                <Section className="pt-2">
                    <div
                        className="mb-6 flex items-center justify-between gap-3 border-b pb-3"
                        style={{ borderColor: 'var(--aw-border)' }}
                    >
                        <div className="flex items-center gap-2.5">
                            <span className="h-3 w-3 rounded-sm bg-[var(--aw-accent)]" aria-hidden="true" />
                            <h2 className="text-lg font-black tracking-tight text-[var(--aw-ink)] uppercase sm:text-xl">
                                Promosi Mitra
                            </h2>
                        </div>
                        <span className="rounded-full bg-[var(--aw-accent-2)] px-3 py-1 font-mono text-[11px] font-black tabular-nums text-[var(--aw-accent-2-ink)] uppercase">
                            {promotions.length} Promo
                        </span>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                        {promotions.map((x) => (
                            <article
                                key={x.id}
                                className="awo-brutal-box rounded-2xl border-l-4 bg-[var(--aw-surface)] p-5 sm:p-6"
                                style={{ borderLeftColor: 'var(--aw-accent)' }}
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="text-base font-black text-[var(--aw-ink)] uppercase">
                                        {x.title}
                                    </h3>
                                    {x?.period && (
                                        <span className="shrink-0 rounded-full bg-[var(--aw-surface-alt)] px-2.5 py-0.5 font-mono text-[10px] font-black tabular-nums text-[var(--aw-accent)] uppercase">
                                            {x.period}
                                        </span>
                                    )}
                                </div>

                                {x?.description && (
                                    <p className="mt-3 text-sm leading-relaxed text-[var(--aw-muted)]">
                                        {x.description}
                                    </p>
                                )}

                                {x?.terms && (
                                    <p
                                        className="mt-4 border-t pt-3 font-mono text-[11px] leading-relaxed text-[var(--aw-muted)]"
                                        style={{ borderColor: 'var(--aw-border)' }}
                                    >
                                        <span className="font-black text-[var(--aw-ink)] uppercase">S&amp;K:</span> {x.terms}
                                    </p>
                                )}
                            </article>
                        ))}
                    </div>
                </Section>
            )}

            {products.length > 0 && (
                <Section className="pt-4">
                    <div
                        className="mb-6 flex items-center justify-between gap-3 border-b pb-3"
                        style={{ borderColor: 'var(--aw-border)' }}
                    >
                        <div className="flex items-center gap-2.5">
                            <span className="h-3 w-3 rounded-sm bg-[var(--aw-accent)]" aria-hidden="true" />
                            <h2 className="text-lg font-black tracking-tight text-[var(--aw-ink)] uppercase sm:text-xl">
                                Katalog &amp; Harga Produk
                            </h2>
                        </div>
                        <span className="rounded-full bg-[var(--aw-surface-alt)] px-3 py-1 font-mono text-[11px] font-black tabular-nums text-[var(--aw-ink)] uppercase">
                            {products.length} Item
                        </span>
                    </div>

                    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {products.map((x) => {
                            const isAvailable = x?.available !== false;
                            return (
                                <li
                                    key={x.id}
                                    className="awo-brutal-box group flex flex-col justify-between overflow-hidden rounded-2xl bg-[var(--aw-surface)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--aw-accent)]"
                                >
                                    <div>
                                        <div
                                            className="aspect-[4/3] overflow-hidden border-b bg-[var(--aw-surface-alt)]"
                                            style={{ borderColor: 'var(--aw-border)' }}
                                        >
                                            {x?.photo ? (
                                                <img
                                                    src={x.photo}
                                                    alt={x.name}
                                                    loading="lazy"
                                                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center font-mono text-xs font-black tracking-wider text-[var(--aw-muted)] uppercase">
                                                    Tanpa Foto
                                                </div>
                                            )}
                                        </div>

                                        <div className="p-4 sm:p-5">
                                            <div className="flex items-start justify-between gap-2">
                                                <h3 className="text-sm font-black leading-snug text-[var(--aw-ink)] transition-colors group-hover:text-[var(--aw-accent)] sm:text-base">
                                                    {x.name}
                                                </h3>
                                                <span
                                                    className="shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-black uppercase"
                                                    style={
                                                        isAvailable
                                                            ? { backgroundColor: '#22C55E', color: '#06210E' }
                                                            : { backgroundColor: 'var(--aw-surface-alt)', color: 'var(--aw-muted)' }
                                                    }
                                                >
                                                    {isAvailable ? 'Tersedia' : 'Habis'}
                                                </span>
                                            </div>

                                            <div className="mt-3 flex flex-wrap items-baseline gap-2 rounded-xl bg-[var(--aw-surface-alt)] px-3 py-2">
                                                <span className="font-mono text-base font-black tabular-nums text-[var(--aw-accent)]">
                                                    {x?.price !== null && x?.price !== undefined ? (
                                                        rupiah(x.price)
                                                    ) : (
                                                        <span className="text-xs font-bold text-[var(--aw-muted)]">
                                                            Hubungi mitra
                                                        </span>
                                                    )}
                                                </span>
                                                {x?.price_note && (
                                                    <span className="font-mono text-[11px] font-semibold text-[var(--aw-muted)]">
                                                        {x.price_note}
                                                    </span>
                                                )}
                                            </div>

                                            {x?.description && (
                                                <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[var(--aw-muted)]">
                                                    {x.description}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div
                                        className="border-t px-4 py-3 sm:px-5"
                                        style={{ borderColor: 'var(--aw-surface-alt)' }}
                                    >
                                        <Link
                                            href="/kontak"
                                            className="inline-flex w-full items-center justify-between font-mono text-[11px] font-black tracking-wider text-[var(--aw-ink)] uppercase transition hover:text-[var(--aw-accent)]"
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
