import { usePage } from '@inertiajs/react';
import PublicLayout, { Section } from '@/Components/PublicLayout';
import PageHero from '@/Components/PageHero';
import { AlbumCard, Empty } from '@/Components/SiteCards';
import { Pagination } from '@/Components/ui';

export default function Gallery({ albums }) {
    const { site } = usePage().props;
    const siteName = site?.name || 'Arek Wetan Organizer';
    const items = albums?.data ?? [];
    const totalAlbums = typeof albums?.total === 'number' ? albums.total : items.length;

    return (
        <PublicLayout title="Galeri">
            <PageHero
                eyebrow="Visual Archive & Momen"
                title="Galeri"
                description={`Kumpulan album dokumentasi dan momen kegiatan ${siteName}.`}
                aside={
                    items.length > 0 && (
                        <div className="awo-brutal-box inline-flex items-center gap-2.5 rounded-2xl bg-[var(--aw-surface)] px-5 py-3.5 font-mono text-xs">
                            <span className="h-2.5 w-2.5 rounded-full bg-[var(--aw-accent)]" aria-hidden="true" />
                            <span className="font-bold text-[var(--aw-muted)] uppercase">Total Album</span>
                            <span className="text-xl font-black tabular-nums text-[var(--aw-ink)]">
                                {totalAlbums}
                            </span>
                        </div>
                    )
                }
            />

            <Section className="py-10">
                <div
                    className="mb-6 flex items-center justify-between gap-3 border-b pb-3"
                    style={{ borderColor: 'var(--aw-border)' }}
                >
                    <div className="flex items-center gap-2.5">
                        <span className="h-3 w-3 rounded-sm bg-[var(--aw-accent)]" aria-hidden="true" />
                        <h2 className="text-lg font-black tracking-tight text-[var(--aw-ink)] uppercase sm:text-xl">
                            Daftar Album
                        </h2>
                    </div>
                    {items.length > 0 && (
                        <span className="rounded-full bg-[var(--aw-surface-alt)] px-3 py-1 font-mono text-[11px] font-black tabular-nums text-[var(--aw-ink)] uppercase">
                            {totalAlbums} Album
                        </span>
                    )}
                </div>

                {items.length === 0 ? (
                    <Empty>Belum ada album yang dipublikasikan.</Empty>
                ) : (
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                        {items.map((a) => (
                            <AlbumCard key={a.id} a={a} />
                        ))}
                    </div>
                )}

                {albums?.links && (
                    <div className="mt-8">
                        <Pagination links={albums.links} />
                    </div>
                )}
            </Section>
        </PublicLayout>
    );
}
