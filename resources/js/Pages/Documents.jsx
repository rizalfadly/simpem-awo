import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import PublicLayout, { Section } from '@/Components/PublicLayout';
import PageHero from '@/Components/PageHero';
import { Empty } from '@/Components/SiteCards';
import { Pagination, cx } from '@/Components/ui';
import PreviewModal from '@/Components/PreviewModal';

export default function Documents({ documents, categories, category }) {
    const { site } = usePage().props;
    const siteName = site?.name || 'Arek Wetan Organizer';
    const items = documents?.data ?? [];
    const activeCategory = category ?? '';
    const totalDocs = typeof documents?.total === 'number' ? documents.total : items.length;
    const [preview, setPreview] = useState(null);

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
        <PublicLayout title="Dokumen">
            <PageHero
                eyebrow="Arsip & Publikasi Resmi"
                title="Dokumen Publik"
                description={`Kumpulan dokumen, regulasi, panduan, dan berkas publik ${siteName} yang dapat diakses dan diunduh.`}
            >
                <div className="flex flex-wrap gap-2" role="navigation" aria-label="Filter kategori dokumen">
                    {tab('/dokumen', 'Semua', activeCategory === '')}
                    {Object.entries(categories ?? {}).map(([k, v]) =>
                        tab(`/dokumen?category=${k}`, v, activeCategory === String(k)),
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
                            {activeCategory
                                ? `Kategori: ${categories?.[activeCategory] ?? activeCategory}`
                                : 'Semua Dokumen'}
                        </h2>
                    </div>
                    {typeof documents?.total === 'number' && (
                        <span className="rounded-full bg-[var(--aw-surface-alt)] px-3 py-1 font-mono text-[11px] font-black tabular-nums text-[var(--aw-ink)] uppercase">
                            {totalDocs} Berkas
                        </span>
                    )}
                </div>

                {items.length === 0 ? (
                    <Empty>Belum ada dokumen publik.</Empty>
                ) : (
                    <ul className="space-y-3">
                        {items.map((d) => (
                            <li
                                key={d.id}
                                className="awo-brutal-box group flex flex-col justify-between gap-4 rounded-2xl bg-[var(--aw-surface)] p-5 transition hover:-translate-y-0.5 hover:border-[var(--aw-accent)] sm:flex-row sm:items-center"
                            >
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        {d.category && (
                                            <span className="rounded-full bg-[var(--aw-accent-2)] px-2.5 py-0.5 font-mono text-[10px] font-black tracking-wider text-[var(--aw-accent-2-ink)] uppercase">
                                                {d.category}
                                            </span>
                                        )}
                                        <span className="font-mono text-[11px] font-bold tabular-nums text-[var(--aw-muted)]">
                                            {d.number ? `${d.number} · ` : ''}
                                            {d.date ? `${d.date} · ` : ''}
                                            {d.size}
                                        </span>
                                    </div>
                                    <p className="mt-2 text-base font-black text-[var(--aw-ink)] transition-colors group-hover:text-[var(--aw-accent)]">
                                        {d.title}
                                    </p>
                                    {d.description && (
                                        <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-[var(--aw-muted)] sm:text-sm">
                                            {d.description}
                                        </p>
                                    )}
                                </div>

                                <div className="flex shrink-0 items-center gap-2">
                                    {d.previewable && (
                                        <button
                                            type="button"
                                            onClick={() => setPreview(d)}
                                            className="awo-brutal-btn cursor-pointer rounded-full bg-[var(--aw-surface-alt)] px-4 py-2 text-xs font-black tracking-wider text-[var(--aw-ink)] uppercase"
                                        >
                                            Lihat
                                        </button>
                                    )}
                                    <a
                                        href={`/dokumen/${d.id}/unduh`}
                                        className="awo-brutal-btn rounded-full bg-[var(--aw-accent)] px-4 py-2 text-xs font-black tracking-wider text-[var(--aw-accent-ink)] uppercase"
                                    >
                                        Unduh
                                    </a>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}

                {documents?.links && (
                    <div className="mt-8">
                        <Pagination links={documents.links} />
                    </div>
                )}
            </Section>

            {preview && <PreviewModal doc={preview} onClose={() => setPreview(null)} />}
        </PublicLayout>
    );
}
