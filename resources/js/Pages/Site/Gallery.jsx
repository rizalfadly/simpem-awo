import { usePage } from '@inertiajs/react';
import PublicLayout, { Section } from '@/Components/PublicLayout';
import { AlbumCard, Empty } from '@/Components/SiteCards';
import { Pagination } from '@/Components/ui';

export default function Gallery({ albums }) {
    const { site } = usePage().props;
    const siteName = site?.name || 'Arek Wetan Organizer';
    const items = albums?.data ?? [];
    const totalAlbums = typeof albums?.total === 'number' ? albums.total : items.length;

    return (
        <PublicLayout title="Galeri">
            {/* Header Banner Modular Grid Beraksen Safety Orange */}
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
                    <div className="relative flex flex-wrap items-end justify-between gap-6 px-4 py-12 sm:px-6 sm:py-16">
                        <span className="pointer-events-none absolute left-3 top-3 h-2 w-2 bg-[#FF5C00]" aria-hidden="true" />
                        <span className="pointer-events-none absolute right-3 top-3 h-2 w-2 bg-[#FF5C00]" aria-hidden="true" />

                        <div>
                            <div className="inline-flex items-center gap-2 border border-[#111214] bg-white px-3 py-1 font-mono text-[11px] font-black tracking-widest text-[#111214] uppercase">
                                <span className="h-2 w-2 bg-[#FF5C00]" />
                                <span>Visual Archive &amp; Momen</span>
                            </div>

                            <h1 className="mt-4 text-4xl font-black leading-[0.96] tracking-tighter text-[#111214] uppercase sm:text-6xl">
                                Galeri
                            </h1>

                            <p className="mt-3 max-w-2xl font-mono text-xs font-bold leading-relaxed text-[#374151] sm:text-sm">
                                Kumpulan album dokumentasi dan momen kegiatan {siteName}.
                            </p>
                        </div>

                        {items.length > 0 && (
                            <div className="awo-brutal-box flex items-center gap-2.5 bg-white px-4 py-2.5 font-mono text-xs">
                                <span className="h-2.5 w-2.5 bg-[#FF5C00]" />
                                <span className="font-bold text-[#4B5563] uppercase">Total Album:</span>
                                <span className="font-black tabular-nums text-[#111214]">
                                    {totalAlbums}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <Section className="py-10">
                <div className="mb-6 flex items-center justify-between gap-3 border-b border-[#CBD2DC] pb-3">
                    <div className="flex items-center gap-2.5">
                        <span className="h-3.5 w-3.5 bg-[#FF5C00]" aria-hidden="true" />
                        <h2 className="font-mono text-lg font-black tracking-tight text-[#FF5C00] uppercase sm:text-xl">
                            Daftar Album
                        </h2>
                    </div>
                    {items.length > 0 && (
                        <span className="font-mono text-xs font-bold text-[#4B5563] uppercase tabular-nums">
                            [{totalAlbums} ALBUM]
                        </span>
                    )}
                </div>

                <div className="mt-6">
                    {items.length === 0 ? (
                        <div className="awo-brutal-box bg-white px-6 py-10 text-center font-mono text-xs font-bold text-[#4B5563] sm:text-sm">
                            <Empty>Belum ada album yang dipublikasikan.</Empty>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                            {items.map((a) => (
                                <AlbumCard key={a.id} a={a} />
                            ))}
                        </div>
                    )}
                </div>

                {albums?.links && (
                    <div className="mt-8">
                        <Pagination links={albums.links} />
                    </div>
                )}
            </Section>
        </PublicLayout>
    );
}