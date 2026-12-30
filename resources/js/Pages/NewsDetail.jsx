import { Link, usePage } from '@inertiajs/react';
import PublicLayout from '@/Components/PublicLayout';
import PageHero from '@/Components/PageHero';

export default function NewsDetail({ post }) {
    const { site } = usePage().props;
    const siteName = site?.name || 'Arek Wetan Organizer';

    return (
        <PublicLayout title={post.title}>
            <PageHero
                backHref="/berita"
                backLabel="Kembali ke Berita"
                title={post.title}
            >
                <div className="flex flex-wrap items-center gap-2.5">
                    {post?.published_at && (
                        <span className="rounded-full border border-[var(--aw-border)] bg-[var(--aw-surface)] px-3.5 py-1 font-mono text-xs font-bold tabular-nums text-[var(--aw-ink)]">
                            {post.published_at}
                        </span>
                    )}
                    {post?.activity && (
                        <Link
                            href={`/kegiatan/${post.activity.slug}`}
                            className="awo-brutal-btn inline-flex items-center gap-1.5 rounded-full bg-[var(--aw-accent)] px-3.5 py-1 font-mono text-xs font-black text-[var(--aw-accent-ink)] uppercase"
                        >
                            <span>Kegiatan: {post.activity.title}</span>
                            <span aria-hidden="true">↗</span>
                        </Link>
                    )}
                </div>
            </PageHero>

            <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
                <div className="awo-brutal-box rounded-2xl bg-[var(--aw-surface)] p-6 sm:p-8">
                    <div
                        className="mb-5 flex items-center gap-2.5 border-b pb-3"
                        style={{ borderColor: 'var(--aw-border)' }}
                    >
                        <span className="h-3 w-3 rounded-sm bg-[var(--aw-accent)]" aria-hidden="true" />
                        <span className="font-mono text-xs font-black tracking-wider text-[var(--aw-accent)] uppercase">
                            {siteName} // Dispatch
                        </span>
                    </div>

                    {post?.cover_full && (
                        <img
                            src={post.cover_full}
                            alt=""
                            className="mb-7 w-full rounded-xl border border-[var(--aw-border)] object-cover"
                        />
                    )}

                    {post?.excerpt && (
                        <p className="rounded-r-xl border-l-4 border-[var(--aw-accent)] bg-[var(--aw-surface-alt)] px-4 py-3 text-sm font-bold leading-relaxed text-[var(--aw-ink)] sm:text-[15px]">
                            {post.excerpt}
                        </p>
                    )}

                    {/* Teks biasa, ditampilkan sebagai teks (bukan HTML) sehingga aman dari penyisipan skrip. */}
                    <div className="mt-6 whitespace-pre-line text-sm leading-relaxed text-[var(--aw-muted)] sm:text-[15px]">
                        {post?.body}
                    </div>
                </div>
            </article>
        </PublicLayout>
    );
}
