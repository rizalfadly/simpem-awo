import { Link, usePage} from '@inertiajs/react';
import PublicLayout, { Section } from '@/Components/PublicLayout';
import { Empty } from '@/Components/SiteCards';
import { Badge, Pagination, cx } from '@/Components/ui';
import PreviewModal from '@/Components/PreviewModal';
import { useState } from 'react';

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
                'border px-3.5 py-1.5 font-mono text-xs font-black tracking-wider uppercase transition sm:text-xs',
                on
                    ? 'border-[#111214] bg-[#FF5C00] text-white'
                    : 'border-[#CBD2DC] bg-white text-[#374151] hover:border-[#FF5C00] hover:text-[#FF5C00]',
            )}
        >
            {label}
        </Link>
    );

    return (
        <PublicLayout title="Dokumen">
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
                    <div className="relative px-4 py-12 sm:px-6 sm:py-16">
                        <span className="pointer-events-none absolute left-3 top-3 h-2 w-2 bg-[#FF5C00]" aria-hidden="true" />
                        <span className="pointer-events-none absolute right-3 top-3 h-2 w-2 bg-[#FF5C00]" aria-hidden="true" />

                        <div className="inline-flex items-center gap-2 border border-[#111214] bg-white px-3 py-1 font-mono text-[11px] font-black tracking-widest text-[#111214] uppercase">
                            <span className="h-2 w-2 bg-[#FF5C00]" />
                            <span>Arsip &amp; Publikasi Resmi</span>
                        </div>

                        <h1 className="mt-4 text-4xl font-black leading-[0.96] tracking-tighter text-[#111214] uppercase sm:text-6xl">
                            Dokumen Publik
                        </h1>

                        <p className="mt-3 max-w-2xl font-mono text-xs font-bold leading-relaxed text-[#374151] sm:text-sm">
                            Kumpulan dokumen, regulasi, panduan, dan berkas publik {siteName} yang dapat diakses dan diunduh.
                        </p>

                        <div className="mt-6 flex flex-wrap gap-2" role="navigation" aria-label="Filter kategori dokumen">
                            {tab('/dokumen', 'Semua', activeCategory === '')}
                            {Object.entries(categories ?? {}).map(([k, v]) =>
                                tab(`/dokumen?category=${k}`, v, activeCategory === String(k)),
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Daftar Dokumen */}
            <Section className="py-10">
                <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#CBD2DC] pb-3">
                    <div className="flex items-center gap-2.5">
                        <span className="h-3.5 w-3.5 bg-[#FF5C00]" aria-hidden="true" />
                        <h2 className="font-mono text-lg font-black tracking-tight text-[#FF5C00] uppercase sm:text-xl">
                            {activeCategory
                                ? `Kategori: ${categories?.[activeCategory] ?? activeCategory}`
                                : 'Semua Dokumen'}
                        </h2>
                    </div>
                    {typeof documents?.total === 'number' && (
                        <span className="border border-[#CBD2DC] bg-white px-3 py-1 font-mono text-xs font-black tabular-nums text-[#111214] uppercase">
                            [{totalDocs} BERKAS]
                        </span>
                    )}
                </div>

                {items.length === 0 ? (
                    <div className="awo-brutal-box bg-white px-6 py-10 text-center font-mono text-xs font-bold text-[#4B5563] sm:text-sm">
                        <Empty>Belum ada dokumen publik.</Empty>
                    </div>
                ) : (
                    <ul className="divide-y divide-[#CBD2DC] overflow-hidden border border-[#CBD2DC] bg-white">
                        {items.map((d) => (
                            <li
                                key={d.id}
                                className="group flex flex-wrap items-center justify-between gap-4 border-l-4 border-transparent px-5 py-4 transition-all hover:border-[#FF5C00] hover:bg-[#F9FAFB]"
                            >
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-black text-[#111214] transition-colors group-hover:text-[#FF5C00] sm:text-base">
                                        {d.title}
                                    </p>
                                    <p className="mt-1 font-mono text-xs font-semibold tabular-nums text-[#4B5563]">
                                        {d.number ? `${d.number} · ` : ''}
                                        {d.date ? `${d.date} · ` : ''}
                                        {d.size}
                                    </p>
                                    {d.description && (
                                        <p className="mt-1.5 whitespace-pre-line font-mono text-xs leading-relaxed text-[#374151]">
                                            {d.description}
                                        </p>
                                    )}
                                </div>

                                <div className="flex shrink-0 items-center gap-3">
                                    <Badge>{d.category}</Badge>
                                    {d.previewable && (
                                        <button
                                            type="button"
                                            onClick={() => setPreview(d)}
                                            className="awo-brutal-btn bg-white px-4 py-2 font-mono text-xs font-black tracking-wider text-[#111214] uppercase hover:bg-[#ECEEF2]"
                                        >
                                            Lihat
                                        </button>
                                    )}
                                    <a
                                        href={`/dokumen/${d.id}/unduh`}
                                        className="awo-brutal-btn bg-[#FF5C00] px-4 py-2 font-mono text-xs font-black tracking-wider text-white uppercase hover:bg-[#E04F00]"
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