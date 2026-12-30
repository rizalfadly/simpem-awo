import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import PublicLayout, { Section } from '@/Components/PublicLayout';
import PageHero from '@/Components/PageHero';
import { Empty, NewsCard } from '@/Components/SiteCards';
import { Pagination } from '@/Components/ui';

export default function NewsList({ posts, q }) {
    const { site } = usePage().props;
    const siteName = site?.name || 'Arek Wetan Organizer';
    const [term, setTerm] = useState(q ?? '');
    const items = posts?.data ?? [];
    const totalPosts = typeof posts?.total === 'number' ? posts.total : items.length;

    return (
        <PublicLayout title="Berita">
            <PageHero
                eyebrow="Kabar & Publikasi"
                title="Berita"
                description={`Informasi terbaru, catatan kegiatan, dan cerita seputar pergerakan ${siteName}.`}
            >
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        router.get('/berita', term ? { q: term } : {}, { preserveState: true });
                    }}
                    className="flex max-w-lg gap-2"
                >
                    <input
                        type="search"
                        value={term}
                        onChange={(e) => setTerm(e.target.value)}
                        placeholder="Cari berita..."
                        aria-label="Cari berita"
                        className="w-full rounded-full border border-[var(--aw-border)] bg-[var(--aw-surface)] px-4 py-2.5 text-sm font-medium text-[var(--aw-ink)] placeholder:text-[var(--aw-muted)] focus:border-[var(--aw-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--aw-accent)]/30"
                    />
                    <button
                        type="submit"
                        className="awo-brutal-btn shrink-0 cursor-pointer rounded-full bg-[var(--aw-accent)] px-5 py-2.5 text-xs font-black tracking-wider text-[var(--aw-accent-ink)] uppercase"
                    >
                        Cari
                    </button>
                </form>
            </PageHero>

            <Section className="py-10">
                <div
                    className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b pb-3"
                    style={{ borderColor: 'var(--aw-border)' }}
                >
                    <div className="flex items-center gap-2.5">
                        <span className="h-3 w-3 rounded-sm bg-[var(--aw-accent)]" aria-hidden="true" />
                        <h2 className="text-lg font-black tracking-tight text-[var(--aw-ink)] uppercase sm:text-xl">
                            {term ? `Hasil pencarian: "${term}"` : 'Semua berita'}
                        </h2>
                    </div>
                    {typeof posts?.total === 'number' && (
                        <span className="rounded-full bg-[var(--aw-surface-alt)] px-3 py-1 font-mono text-[11px] font-black tabular-nums text-[var(--aw-ink)] uppercase">
                            {totalPosts} Berita
                        </span>
                    )}
                </div>

                {items.length === 0 ? (
                    <Empty>{term ? 'Tidak ada berita yang cocok dengan pencarian.' : 'Belum ada berita.'}</Empty>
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
