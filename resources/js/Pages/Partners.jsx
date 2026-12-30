import { Link, usePage } from '@inertiajs/react';
import PublicLayout, { Section } from '@/Components/PublicLayout';
import PageHero from '@/Components/PageHero';
import { Empty } from '@/Components/SiteCards';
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
                'awo-brutal-btn rounded-full px-4 py-1.5 font-mono text-xs font-black tracking-wide uppercase',
                on
                    ? 'bg-[var(--aw-ink)] text-[var(--aw-bg)]'
                    : 'bg-[var(--aw-surface)] text-[var(--aw-ink)] hover:bg-[var(--aw-accent-2)] hover:text-[var(--aw-accent-2-ink)]',
            )}
        >
            {label}
        </Link>
    );

    return (
        <PublicLayout title="Mitra & UMKM">
            <PageHero
                eyebrow="Kolaborasi & Ekosistem"
                title="Mitra & UMKM"
                description={`UMKM binaan, sponsor, dan lembaga yang bekerja sama dengan ${siteName}.`}
                aside={
                    <div className="awo-brutal-box rounded-2xl bg-[var(--aw-surface)] px-5 py-3.5">
                        <span className="block font-mono text-[10px] font-black tracking-widest text-[var(--aw-muted)] uppercase">
                            Mitra Terdaftar
                        </span>
                        <span className="mt-0.5 block font-mono text-2xl font-black leading-none tabular-nums text-[var(--aw-accent)]">
                            {totalPartners}
                        </span>
                    </div>
                }
            >
                <div className="flex flex-wrap gap-2" role="navigation" aria-label="Filter tipe mitra">
                    {tab('/mitra', 'Semua', activeType === '')}
                    {Object.entries(types ?? {}).map(([k, v]) =>
                        tab(`/mitra?type=${k}`, v, activeType === String(k)),
                    )}
                </div>
            </PageHero>

            <Section className="py-10">
                <div
                    className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b pb-3"
                    style={{ borderColor: 'var(--aw-border)' }}
                >
                    <div className="flex items-center gap-2.5">
                        <span className="h-3 w-3 rounded-sm bg-[var(--aw-accent)]" aria-hidden="true" />
                        <h2 className="text-lg font-black tracking-tight text-[var(--aw-ink)] uppercase sm:text-xl">
                            {activeType ? `Kategori: ${types?.[activeType] ?? activeType}` : 'Semua Mitra & UMKM'}
                        </h2>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="rounded-full bg-[var(--aw-surface-alt)] px-3 py-1 font-mono text-[11px] font-black tabular-nums text-[var(--aw-ink)] uppercase">
                            {totalPartners} Mitra
                        </span>
                        <Link
                            href="/kontak"
                            className="font-mono text-xs font-black tracking-wider text-[var(--aw-accent)] uppercase hover:underline"
                        >
                            Ajukan Kemitraan →
                        </Link>
                    </div>
                </div>

                {items.length === 0 ? (
                    <Empty>Belum ada mitra yang ditampilkan.</Empty>
                ) : (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((p) => (
                            <Link
                                key={p.slug}
                                href={`/mitra/${p.slug}`}
                                className="awo-brutal-box group flex flex-col justify-between overflow-hidden rounded-2xl bg-[var(--aw-surface)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--aw-accent)]"
                            >
                                <div className="flex items-start gap-4 p-5">
                                    {p.logo ? (
                                        <img
                                            src={p.logo}
                                            alt=""
                                            loading="lazy"
                                            className="h-14 w-14 shrink-0 rounded-xl border border-[var(--aw-border)] object-cover"
                                        />
                                    ) : (
                                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[var(--aw-ink)] font-mono text-lg font-black text-[var(--aw-accent-2)]">
                                            {p.name.slice(0, 1).toUpperCase()}
                                        </span>
                                    )}
                                    <div className="min-w-0">
                                        <h3 className="truncate text-base font-black leading-snug text-[var(--aw-ink)] transition-colors group-hover:text-[var(--aw-accent)]">
                                            {p.name}
                                        </h3>
                                        <p className="mt-0.5 text-xs font-semibold text-[var(--aw-muted)]">
                                            {p.type_label}
                                            {p.sector ? ` · ${p.sector}` : ''}
                                            {p.city ? ` · ${p.city}` : ''}
                                        </p>
                                        {p.blurb && (
                                            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--aw-muted)]">
                                                {p.blurb}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div
                                    className="flex items-center justify-between border-t bg-[var(--aw-surface-alt)] px-5 py-2.5 font-mono text-[11px] font-black uppercase"
                                    style={{ borderColor: 'var(--aw-border)' }}
                                >
                                    <span className="truncate text-[var(--aw-muted)]">
                                        {p?.city || p?.sector || p?.type_label || 'Mitra Resmi'}
                                    </span>
                                    <span className="shrink-0 text-[var(--aw-accent)]">
                                        Katalog &amp; Harga →
                                    </span>
                                </div>
                            </Link>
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
