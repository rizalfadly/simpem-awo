import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import PublicLayout, { Section } from '@/Components/PublicLayout';
import { Empty, NewsCard } from '@/Components/SiteCards';
import { Button, Input, Pagination } from '@/Components/ui';

export default function NewsList({ posts, q }) {
    const { site } = usePage().props;
    const siteName = site?.name || 'Arek Wetan Organizer';
    const [term, setTerm] = useState(q ?? '');
    const items = posts?.data ?? [];
    const totalPosts = typeof posts?.total === 'number' ? posts.total : items.length;

    return (
        <PublicLayout title="Berita">
            {/* Header Banner Modular Grid + Kolom Pencarian Beraksen Safety Orange */}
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
                    <div className="relative px-4 py-12 sm:px-6 sm:py-16">
                        <span className="pointer-events-none absolute left-3 top-3 h-2 w-2 bg-[#FF5C00]" aria-hidden="true" />
                        <span className="pointer-events-none absolute right-3 top-3 h-2 w-2 bg-[#FF5C00]" aria-hidden="true" />

                        <div className="inline-flex items-center gap-2 border border-[#111214] bg-white px-3 py-1 font-mono text-[11px] font-black tracking-widest text-[#111214] uppercase">
                            <span className="h-2 w-2 bg-[#FF5C00]" />
                            <span>Kabar &amp; Publikasi</span>
                        </div>

                        <h1 className="mt-4 text-4xl font-black leading-[0.96] tracking-tighter text-[#111214] uppercase sm:text-6xl">
                            Berita
                        </h1>

                        <p className="mt-3 max-w-2xl font-mono text-xs font-bold leading-relaxed text-[#374151] sm:text-sm">
                            Informasi terbaru, catatan kegiatan, dan cerita seputar pergerakan {siteName}.
                        </p>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                router.get('/berita', term ? { q: term } : {}, { preserveState: true });
                            }}
                            className="mt-6 flex max-w-lg gap-2"
                        >
                            <Input
                                type="search"
                                value={term}
                                onChange={(e) => setTerm(e.target.value)}
                                placeholder="Cari berita..."
                                aria-label="Cari berita"
                                className="border-[#111214] bg-white font-mono text-xs text-[#111214] placeholder:text-[#6B7280] focus:border-[#FF5C00] focus:ring-[#FF5C00]"
                            />
                            <Button
                                type="submit"
                                className="awo-brutal-btn shrink-0 bg-[#FF5C00] font-mono text-xs font-black tracking-wider text-white uppercase hover:bg-[#E04F00]"
                            >
                                Cari
                            </Button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Daftar Berita */}
            <Section className="py-10">
                <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#CBD2DC] pb-3">
                    <div className="flex items-center gap-2.5">
                        <span className="h-3.5 w-3.5 bg-[#FF5C00]" aria-hidden="true" />
                        <h2 className="font-mono text-lg font-black tracking-tight text-[#FF5C00] uppercase sm:text-xl">
                            {term ? `Hasil pencarian: "${term}"` : 'Semua berita'}
                        </h2>
                    </div>
                    {typeof posts?.total === 'number' && (
                        <span className="border border-[#CBD2DC] bg-white px-3 py-1 font-mono text-xs font-black tabular-nums text-[#111214] uppercase">
                            [{totalPosts} BERITA]
                        </span>
                    )}
                </div>

                {items.length === 0 ? (
                    <div className="awo-brutal-box bg-white px-6 py-10 text-center font-mono text-xs font-bold text-[#4B5563] sm:text-sm">
                        <Empty>{term ? 'Tidak ada berita yang cocok dengan pencarian.' : 'Belum ada berita.'}</Empty>
                    </div>
                ) : (
                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {items.map((n) => (
                            <NewsCard key={n.slug} n={n} />
                        ))}
                    </div>
                )}

                {posts?.links && (
                    <div className="mt-8">
                        <Pagination links={posts.links} />
                    </div>
                )}
            </Section>
        </PublicLayout>
    );
}