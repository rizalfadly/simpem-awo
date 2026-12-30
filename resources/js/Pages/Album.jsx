import { useState } from 'react';
import Lightbox from '@/Components/Lightbox';
import PublicLayout, { Section } from '@/Components/PublicLayout';
import PageHero from '@/Components/PageHero';
import { Empty } from '@/Components/SiteCards';

export default function Album({ album, media = [] }) {
    const photos = media.filter((m) => m.type === 'photo');
    const videos = media.filter((m) => m.type === 'video');
    const [open, setOpen] = useState(null);

    return (
        <PublicLayout title={album.title}>
            <PageHero
                backHref="/galeri"
                backLabel="Kembali ke Galeri"
                title={album.title}
                description={album.description}
                aside={
                    <div className="awo-brutal-box inline-flex items-center gap-4 rounded-2xl bg-[var(--aw-surface)] px-5 py-3">
                        {album.date && (
                            <div>
                                <span className="block font-mono text-[10px] font-black tracking-widest text-[var(--aw-muted)] uppercase">
                                    Tanggal
                                </span>
                                <span className="font-mono text-xs font-black tabular-nums text-[var(--aw-ink)]">
                                    {album.date}
                                </span>
                            </div>
                        )}
                        <div>
                            <span className="block font-mono text-[10px] font-black tracking-widest text-[var(--aw-muted)] uppercase">
                                Media
                            </span>
                            <span className="font-mono text-sm font-black tabular-nums text-[var(--aw-accent)]">
                                {photos.length + videos.length}
                            </span>
                        </div>
                    </div>
                }
            />

            <Section className="space-y-12 py-10">
                {photos.length === 0 && videos.length === 0 && (
                    <Empty>Belum ada foto atau video dalam album ini.</Empty>
                )}

                {photos.length > 0 && (
                    <div>
                        <div
                            className="mb-5 flex items-center justify-between gap-3 border-b pb-3"
                            style={{ borderColor: 'var(--aw-border)' }}
                        >
                            <div className="flex items-center gap-2.5">
                                <span className="h-3 w-3 rounded-sm bg-[var(--aw-accent)]" aria-hidden="true" />
                                <h2 className="text-lg font-black tracking-tight text-[var(--aw-ink)] uppercase">
                                    Foto
                                </h2>
                            </div>
                            <span className="rounded-full bg-[var(--aw-surface-alt)] px-3 py-1 font-mono text-[11px] font-black tabular-nums text-[var(--aw-ink)] uppercase">
                                {photos.length} Foto
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                            {photos.map((m, i) => (
                                <figure key={m.id} className="group">
                                    <button
                                        type="button"
                                        onClick={() => setOpen(i)}
                                        aria-label={`Buka foto ${i + 1}`}
                                        className="awo-brutal-box block aspect-square w-full cursor-pointer overflow-hidden rounded-2xl bg-[var(--aw-surface-alt)] transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--aw-accent)]"
                                    >
                                        <img
                                            src={m.thumb}
                                            alt={m.caption ?? `Foto ${i + 1}`}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                        />
                                    </button>
                                    {m.caption && (
                                        <figcaption className="mt-2 px-1 text-xs leading-snug text-[var(--aw-muted)]">
                                            {m.caption}
                                        </figcaption>
                                    )}
                                </figure>
                            ))}
                        </div>
                    </div>
                )}

                {videos.length > 0 && (
                    <div>
                        <div
                            className="mb-5 flex items-center justify-between gap-3 border-b pb-3"
                            style={{ borderColor: 'var(--aw-border)' }}
                        >
                            <div className="flex items-center gap-2.5">
                                <span className="h-3 w-3 rounded-sm bg-[var(--aw-accent)]" aria-hidden="true" />
                                <h2 className="text-lg font-black tracking-tight text-[var(--aw-ink)] uppercase">
                                    Video
                                </h2>
                            </div>
                            <span className="rounded-full bg-[var(--aw-surface-alt)] px-3 py-1 font-mono text-[11px] font-black tabular-nums text-[var(--aw-ink)] uppercase">
                                {videos.length} Video
                            </span>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                            {videos.map((m) => (
                                <div key={m.id}>
                                    <div className="awo-brutal-box overflow-hidden rounded-2xl bg-[#0F0F0E]">
                                        {m.embed ? (
                                            <iframe
                                                src={m.embed}
                                                title={m.caption ?? 'Video'}
                                                loading="lazy"
                                                allowFullScreen
                                                referrerPolicy="strict-origin-when-cross-origin"
                                                className="aspect-video w-full"
                                            />
                                        ) : m.src ? (
                                            <video
                                                controls
                                                preload="metadata"
                                                src={m.src}
                                                className="aspect-video w-full"
                                            />
                                        ) : (
                                            <a
                                                href={m.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex aspect-video items-center justify-center bg-[var(--aw-surface)] p-4 text-center text-sm font-black text-[var(--aw-accent)] hover:underline"
                                            >
                                                Tonton video di tab baru ↗
                                            </a>
                                        )}
                                    </div>
                                    {m.caption && (
                                        <p className="mt-2 px-1 text-xs leading-snug text-[var(--aw-muted)]">
                                            {m.caption}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </Section>

            {open !== null && (
                <Lightbox items={photos} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
            )}
        </PublicLayout>
    );
}
