import { usePage } from '@inertiajs/react';
import PublicLayout, { Section, phaseLabel } from '@/Components/PublicLayout';
import PageHero from '@/Components/PageHero';
import { AlbumCard, NewsCard, formatWhen } from '@/Components/SiteCards';

function PhasePill({ phase }) {
    const label = phaseLabel?.[phase];
    if (!label) return null;

    const styles =
        phase === 'running'
            ? { backgroundColor: '#22C55E', color: '#06210E' }
            : phase === 'upcoming'
              ? { backgroundColor: 'var(--aw-accent-2)', color: 'var(--aw-accent-2-ink)' }
              : { backgroundColor: 'var(--aw-surface-alt)', color: 'var(--aw-muted)' };

    return (
        <span
            className="inline-flex items-center rounded-full px-3 py-1 font-mono text-xs font-black tracking-wide uppercase"
            style={styles}
        >
            {label}
        </span>
    );
}

export default function Activity({ activity: a, albums = [], news = [] }) {
    const { site } = usePage().props;
    const siteName = site?.name || 'Arek Wetan Organizer';
    const formattedWhen = formatWhen(a?.when);

    const metaItems = [
        formattedWhen && { label: 'Waktu', value: <span className="tabular-nums">{formattedWhen}</span> },
        a?.location && { label: 'Lokasi', value: a.location },
        a?.division && { label: 'Penyelenggara', value: a.division },
        a?.category && { label: 'Kategori', value: a.category },
    ].filter(Boolean);

    return (
        <PublicLayout title={a.title}>
            <PageHero
                backHref="/kegiatan"
                backLabel="Kembali ke Kegiatan"
                title={a.title}
                aside={a?.phase && <PhasePill phase={a.phase} />}
            >
                {metaItems.length > 0 && (
                    <dl className="grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {metaItems.map((item) => (
                            <div
                                key={item.label}
                                className="awo-brutal-box rounded-2xl bg-[var(--aw-surface)] p-4"
                            >
                                <dt className="font-mono text-[10px] font-black tracking-widest text-[var(--aw-muted)] uppercase">
                                    {item.label}
                                </dt>
                                <dd className="mt-1 text-sm font-bold text-[var(--aw-ink)]">
                                    {item.value}
                                </dd>
                            </div>
                        ))}
                    </dl>
                )}
            </PageHero>

            <Section className="py-10">
                <div className="grid max-w-5xl gap-6 lg:grid-cols-12">
                    {a?.flyer && (
                        <div className="lg:col-span-5">
                            <div className="awo-brutal-box relative overflow-hidden rounded-2xl bg-[#0F0F0E]">
                                <img
                                    src={a.flyer}
                                    alt=""
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-xl"
                                />
                                <img
                                    src={a.flyer}
                                    alt={`Flyer ${a.title}`}
                                    className="relative z-10 max-h-[480px] w-full object-contain p-3"
                                />
                            </div>
                        </div>
                    )}

                    <div className={a?.flyer ? 'lg:col-span-7' : 'lg:col-span-12'}>
                        <div className="awo-brutal-box rounded-2xl bg-[var(--aw-surface)] p-6 sm:p-8">
                            <div
                                className="mb-4 flex items-center gap-2.5 border-b pb-3"
                                style={{ borderColor: 'var(--aw-border)' }}
                            >
                                <span className="h-3 w-3 rounded-sm bg-[var(--aw-accent)]" aria-hidden="true" />
                                <h2 className="text-base font-black tracking-tight text-[var(--aw-ink)] uppercase sm:text-lg">
                                    Ringkasan Kegiatan
                                </h2>
                            </div>

                            {a?.summary ? (
                                <p className="whitespace-pre-line text-sm leading-relaxed text-[var(--aw-muted)] sm:text-[15px]">
                                    {a.summary}
                                </p>
                            ) : (
                                <p className="text-sm text-[var(--aw-muted)]">
                                    Detail ringkasan kegiatan {siteName} belum ditambahkan.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </Section>

            {albums.length > 0 && (
                <Section eyebrow="Galeri Terkait" title="Dokumentasi" className="pt-2">
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                        {albums.map((x) => (
                            <AlbumCard key={x.id} a={x} />
                        ))}
                    </div>
                </Section>
            )}

            {news.length > 0 && (
                <Section eyebrow="Artikel Terkait" title="Berita kegiatan" className="pt-2">
                    <div className="grid gap-5 md:grid-cols-3">
                        {news.map((n) => (
                            <NewsCard key={n.slug} n={n} />
                        ))}
                    </div>
                </Section>
            )}
        </PublicLayout>
    );
}
