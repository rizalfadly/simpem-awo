import { usePage } from '@inertiajs/react';
import PublicLayout, { Section } from '@/Components/PublicLayout';
import PageHero from '@/Components/PageHero';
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
            <PageHero
                eyebrow="Agenda & Rekam Jejak"
                title="Kegiatan"
                description={`Rangkaian program, agenda mendatang, dan dokumentasi kegiatan yang sudah terlaksana bersama ${siteName}.`}
                aside={
                    <div className="awo-brutal-box inline-flex items-center gap-4 rounded-2xl bg-[var(--aw-surface)] px-5 py-3.5">
                        <div>
                            <span className="block font-mono text-[10px] font-black tracking-widest text-[var(--aw-muted)] uppercase">
                                Aktif
                            </span>
                            <span className="font-mono text-2xl font-black leading-none tabular-nums text-[var(--aw-accent)]">
                                {upcomingList.length}
                            </span>
                        </div>
                        <span className="h-8 w-px opacity-20" style={{ backgroundColor: 'var(--aw-ink)' }} aria-hidden="true" />
                        <div>
                            <span className="block font-mono text-[10px] font-black tracking-widest text-[var(--aw-muted)] uppercase">
                                Arsip
                            </span>
                            <span className="font-mono text-2xl font-black leading-none tabular-nums text-[var(--aw-ink)]">
                                {pastTotal}
                            </span>
                        </div>
                    </div>
                }
            />

            <Section className="space-y-12 py-10">
                <div>
                    <div
                        className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b pb-3"
                        style={{ borderColor: 'var(--aw-border)' }}
                    >
                        <div className="flex items-center gap-2.5">
                            <span className="h-3 w-3 rounded-sm bg-[var(--aw-accent)]" aria-hidden="true" />
                            <h2 className="text-lg font-black tracking-tight text-[var(--aw-ink)] uppercase sm:text-xl">
                                Akan datang &amp; berlangsung
                            </h2>
                        </div>
                        <span className="rounded-full bg-[var(--aw-accent-2)] px-3 py-1 font-mono text-[11px] font-black tabular-nums text-[var(--aw-accent-2-ink)] uppercase">
                            {upcomingList.length} Agenda
                        </span>
                    </div>

                    {upcomingList.length === 0 ? (
                        <Empty>Belum ada kegiatan yang dijadwalkan.</Empty>
                    ) : (
                        <div className={upcomingList.length === 1 ? 'mx-auto w-full max-w-2xl' : 'grid gap-5 lg:grid-cols-2'}>
                            {upcomingList.map((a) => (
                                <ActivityCard key={a.slug} a={a} />
                            ))}
                        </div>
                    )}
                </div>

                <div>
                    <div
                        className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b pb-3"
                        style={{ borderColor: 'var(--aw-border)' }}
                    >
                        <div className="flex items-center gap-2.5">
                            <span className="h-3 w-3 rounded-sm bg-[var(--aw-ink)]" aria-hidden="true" />
                            <h2 className="text-lg font-black tracking-tight text-[var(--aw-ink)] uppercase sm:text-xl">
                                Kegiatan terlaksana
                            </h2>
                        </div>
                        <span className="rounded-full bg-[var(--aw-surface-alt)] px-3 py-1 font-mono text-[11px] font-black tabular-nums text-[var(--aw-ink)] uppercase">
                            {pastTotal} Arsip
                        </span>
                    </div>

                    {pastItems.length === 0 ? (
                        <Empty>Belum ada kegiatan yang dipublikasikan.</Empty>
                    ) : (
                        <>
                            <div className="grid gap-5 lg:grid-cols-2">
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
