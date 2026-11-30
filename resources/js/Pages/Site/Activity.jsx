import { Link, usePage } from '@inertiajs/react';
import PublicLayout, { Section, phaseLabel, phaseTone } from '@/Components/PublicLayout';
import { AlbumCard, NewsCard } from '@/Components/SiteCards';
import { Badge } from '@/Components/ui';

export default function Activity({ activity: a, albums = [], news = [] }) {
    const { site } = usePage().props;
    const siteName = site?.name || 'Arek Wetan Organizer';

    const metaItems = [
        a?.when && { label: 'Waktu', value: <span className="tabular-nums">{a.when}</span> },
        a?.location && { label: 'Lokasi', value: a.location },
        a?.division && { label: 'Penyelenggara', value: a.division },
        a?.category && { label: 'Kategori', value: a.category },
    ].filter(Boolean);

    return (
        <PublicLayout title={a.title}>
            {/* Header Banner Detail Kegiatan */}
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

                        <Link
                            href="/kegiatan"
                            className="inline-flex items-center gap-1.5 border border-[#111214] bg-white px-3 py-1 font-mono text-[11px] font-black tracking-wider text-[#111214] uppercase transition hover:border-[#FF5C00] hover:text-[#FF5C00]"
                        >
                            <span aria-hidden="true">←</span>
                            <span>Kembali ke Kegiatan</span>
                        </Link>

                        <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
                            <h1 className="max-w-4xl text-3xl font-black leading-[1.02] tracking-tighter text-[#111214] uppercase sm:text-5xl lg:text-6xl">
                                {a.title}
                            </h1>
                            {a?.phase && phaseLabel[a.phase] && (
                                <Badge tone={phaseTone[a.phase] ?? 'neutral'}>
                                    {phaseLabel[a.phase]}
                                </Badge>
                            )}
                        </div>

                        {metaItems.length > 0 && (
                            <dl className="mt-8 grid max-w-4xl divide-y divide-[#CBD2DC] border border-[#CBD2DC] bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                                {metaItems.map((item) => (
                                    <div key={item.label} className="p-4">
                                        <dt className="font-mono text-[10px] font-black tracking-widest text-[#6B7280] uppercase">
                                            {item.label}
                                        </dt>
                                        <dd className="mt-1 font-mono text-xs font-bold text-[#111214] sm:text-sm">
                                            {item.value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        )}
                    </div>
                </div>
            </section>

            {/* Ringkasan Kegiatan */}
            <Section className="py-10">
                <div className="awo-brutal-box max-w-4xl bg-white p-6 sm:p-8">
                    <div className="mb-4 flex items-center gap-2.5 border-b border-[#CBD2DC] pb-3">
                        <span className="h-3.5 w-3.5 bg-[#FF5C00]" aria-hidden="true" />
                        <h2 className="font-mono text-base font-black tracking-tight text-[#FF5C00] uppercase sm:text-lg">
                            Ringkasan Kegiatan
                        </h2>
                    </div>

                    {a?.summary ? (
                        <p className="whitespace-pre-line font-mono text-xs leading-relaxed text-[#374151] sm:text-sm">
                            {a.summary}
                        </p>
                    ) : (
                        <p className="font-mono text-xs text-[#6B7280]">
                            Detail ringkasan kegiatan {siteName} belum ditambahkan.
                        </p>
                    )}
                </div>
            </Section>

            {/* Dokumentasi Album Terkait */}
            {albums.length > 0 && (
                <Section title="Dokumentasi" className="pt-2">
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                        {albums.map((x) => (
                            <AlbumCard key={x.id} a={x} />
                        ))}
                    </div>
                </Section>
            )}

            {/* Berita Terkait Kegiatan */}
            {news.length > 0 && (
                <Section title="Berita kegiatan" className="pt-2">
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