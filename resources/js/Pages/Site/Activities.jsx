import { usePage } from '@inertiajs/react';
import PublicLayout, { Section } from '@/Components/PublicLayout';
import { ActivityCard, Empty } from '@/Components/SiteCards';
import { Pagination } from '@/Components/ui';

export default function Activities({ upcoming, past }) {
    const { site } = usePage().props;
    const siteName = site?.name || 'Arek Wetan Organizer';
    const upcomingList = upcoming ?? [];
    const pastItems = past?.data ?? [];
    const pastTotal = typeof past?.total === 'number' ? past.total : pastItems.length;

    return (
        <PublicLayout title="Kegiatan">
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
                            <span>Agenda &amp; Rekam Jejak</span>
                        </div>

                        <h1 className="mt-4 text-4xl font-black leading-[0.96] tracking-tighter text-[#111214] uppercase sm:text-6xl">
                            Kegiatan
                        </h1>

                        <p className="mt-3 max-w-2xl font-mono text-xs font-bold leading-relaxed text-[#374151] sm:text-sm">
                            Rangkaian program, agenda mendatang, dan dokumentasi kegiatan yang sudah terlaksana bersama {siteName}.
                        </p>
                    </div>
                </div>
            </section>

            {/* Daftar Kegiatan */}
            <Section className="space-y-12 py-10">
                <div>
                    <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#CBD2DC] pb-3">
                        <div className="flex items-center gap-2.5">
                            <span className="h-3.5 w-3.5 bg-[#FF5C00]" aria-hidden="true" />
                            <h2 className="font-mono text-lg font-black tracking-tight text-[#FF5C00] uppercase sm:text-xl">
                                Akan datang &amp; berlangsung
                            </h2>
                        </div>
                        <span className="border border-[#CBD2DC] bg-white px-3 py-1 font-mono text-xs font-black tabular-nums text-[#111214] uppercase">
                            [{upcomingList.length} AGENDA]
                        </span>
                    </div>

                    {upcomingList.length === 0 ? (
                        <div className="awo-brutal-box bg-white px-6 py-10 text-center font-mono text-xs font-bold text-[#4B5563] sm:text-sm">
                            <Empty>Belum ada kegiatan yang dijadwalkan.</Empty>
                        </div>
                    ) : (
                        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                            {upcomingList.map((a) => (
                                <ActivityCard key={a.slug} a={a} />
                            ))}
                        </div>
                    )}
                </div>

                <div>
                    <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#CBD2DC] pb-3">
                        <div className="flex items-center gap-2.5">
                            <span className="h-3.5 w-3.5 bg-[#111214]" aria-hidden="true" />
                            <h2 className="font-mono text-lg font-black tracking-tight text-[#D9480F] uppercase sm:text-xl">
                                Kegiatan terlaksana
                            </h2>
                        </div>
                        <span className="border border-[#CBD2DC] bg-white px-3 py-1 font-mono text-xs font-black tabular-nums text-[#111214] uppercase">
                            [{pastTotal} ARSIP]
                        </span>
                    </div>

                    {pastItems.length === 0 ? (
                        <div className="awo-brutal-box bg-white px-6 py-10 text-center font-mono text-xs font-bold text-[#4B5563] sm:text-sm">
                            <Empty>Belum ada kegiatan yang dipublikasikan.</Empty>
                        </div>
                    ) : (
                        <>
                            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                                {pastItems.map((a) => (
                                    <ActivityCard key={a.slug} a={a} />
                                ))}
                            </div>
                            {past?.links && (
                                <div className="mt-8">
                                    <Pagination links={past.links} />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </Section>
        </PublicLayout>
    );
}