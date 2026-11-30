import { Link, usePage } from '@inertiajs/react';
import PublicLayout from '@/Components/PublicLayout';

export default function NewsDetail({ post }) {
    const { site } = usePage().props;
    const siteName = site?.name || 'Arek Wetan Organizer';

    return (
        <PublicLayout title={post.title}>
            {/* Header Artikel Modular Grid Beraksen Safety Orange */}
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
                    <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
                        <span className="pointer-events-none absolute left-3 top-3 h-2 w-2 bg-[#FF5C00]" aria-hidden="true" />
                        <span className="pointer-events-none absolute right-3 top-3 h-2 w-2 bg-[#FF5C00]" aria-hidden="true" />

                        <Link
                            href="/berita"
                            className="inline-flex items-center gap-1.5 border border-[#111214] bg-white px-3 py-1 font-mono text-[11px] font-black tracking-wider text-[#111214] uppercase transition hover:border-[#FF5C00] hover:text-[#FF5C00]"
                        >
                            <span aria-hidden="true">←</span>
                            <span>Kembali ke Berita</span>
                        </Link>

                        <h1 className="mt-5 text-3xl font-black leading-[1.02] tracking-tighter text-[#111214] uppercase sm:text-5xl">
                            {post.title}
                        </h1>

                        <div className="mt-4 flex flex-wrap items-center gap-2.5 font-mono text-xs font-bold text-[#4B5563] sm:text-xs">
                            {post?.published_at && (
                                <span className="border border-[#CBD2DC] bg-white px-2.5 py-1 tabular-nums text-[#111214]">
                                    {post.published_at}
                                </span>
                            )}
                            {post?.activity && (
                                <Link
                                    href={`/kegiatan/${post.activity.slug}`}
                                    className="inline-flex items-center gap-1.5 border border-[#111214] bg-[#FF5C00] px-2.5 py-1 font-black text-white uppercase transition hover:bg-[#E04F00]"
                                >
                                    <span>Kegiatan: {post.activity.title}</span>
                                    <span aria-hidden="true">↗</span>
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Isi Artikel */}
            <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
                <div className="awo-brutal-box bg-white p-6 sm:p-8">
                    <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#CBD2DC] pb-3">
                        <div className="flex items-center gap-2.5">
                            <span className="h-3.5 w-3.5 bg-[#FF5C00]" aria-hidden="true" />
                            <span className="font-mono text-xs font-black tracking-wider text-[#FF5C00] uppercase">
                                {siteName} // Dispatch
                            </span>
                        </div>
                    </div>

                    {post?.cover_full && (
                        <img
                            src={post.cover_full}
                            alt=""
                            className="mb-7 w-full border border-[#CBD2DC] object-cover"
                        />
                    )}

                    {post?.excerpt && (
                        <p className="border-l-4 border-[#FF5C00] bg-[#ECEEF2] py-3 pl-4 pr-4 font-mono text-xs font-bold leading-relaxed text-[#111214] sm:text-sm">
                            {post.excerpt}
                        </p>
                    )}

                    {/* Teks biasa, ditampilkan sebagai teks (bukan HTML) sehingga aman dari penyisipan skrip. */}
                    <div className="mt-6 whitespace-pre-line font-mono text-xs leading-relaxed text-[#374151] sm:text-sm">
                        {post?.body}
                    </div>
                </div>
            </article>
        </PublicLayout>
    );
}