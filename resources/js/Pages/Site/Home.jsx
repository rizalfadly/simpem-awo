import { Link } from '@inertiajs/react';
import PublicLayout, { Section, phaseLabel } from '@/Components/PublicLayout';
import HeroSpotlight from '@/Components/HeroSpotlight';
import { ActivityCard, AlbumCard, NewsCard, PartnerCard } from '@/Components/SiteCards';

const VIBES = [
    'AREK WETAN ORGANIZER',
    'KREATIF & KOLABORATIF',
    'RUANG EKSPRESI PEMUDA',
    'AKSI NYATA LAPANGAN',
    'KOMUNITAS & KARYA',
    'SOLIDARITAS TANPA BATAS',
];

const COLS = { 2: 'sm:grid-cols-2', 3: 'md:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' };
const gridLayout = (count, max = 3, base = 'grid gap-5') =>
    count <= 1 ? 'mx-auto w-full max-w-xl' : `${base} ${COLS[Math.min(count, max)] ?? COLS[3]}`;

function Band({ eyebrow, title, href, label, alt, children }) {
    return (
        <section
            className="border-b transition-colors duration-200"
            style={{
                borderColor: 'var(--aw-border)',
                backgroundColor: alt ? 'var(--aw-surface)' : 'transparent',
            }}
        >
            <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--aw-border)' }}>
                    <div>
                        <p className="mb-1 font-mono text-[11px] font-black tracking-widest text-[var(--aw-accent)] uppercase">
                            {eyebrow}
                        </p>
                        <h2 className="flex items-center gap-2.5 text-xl font-black tracking-tight text-[var(--aw-ink)] uppercase sm:text-2xl">
                            <span className="h-3 w-3 shrink-0 rounded-sm bg-[var(--aw-accent)]" aria-hidden="true" />
                            <span>{title}</span>
                        </h2>
                    </div>
                    <Link href={href} className="inline-flex items-center gap-1.5 font-mono text-xs font-black tracking-wider text-[var(--aw-ink)] uppercase transition hover:text-[var(--aw-accent)]">
                        <span>{label}</span>
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>
                {children}
            </div>
        </section>
    );
}

export default function Home({ site, stats, news = [], activities = [], albums = [], partners = [] }) {
    const hasContent = activities.length + news.length + albums.length + partners.length > 0;
    const siteName = site?.name || 'Arek Wetan Organizer';
    const activeActivities = activities.filter((a) => a.phase !== 'done');
    const runningActivities = activeActivities.filter((a) => a.phase === 'running');
    const spotlightItems = runningActivities.length > 0 ? runningActivities : activeActivities;
    const description =
        site?.tagline && site.tagline.trim().toLowerCase() !== 'satu tujuan, satu langkah'
            ? site.tagline
            : 'Ruang kumpul, aksi nyata, dan karya bareng pemuda lokal — dari santunan warga sampai kolaborasi UMKM.';

    const completedCount = Number(stats?.activities ?? 0);
    const statItems = [
        { label: 'Anggota Aktif', value: stats?.members ?? 0, note: 'Solid & siap gerak', href: '/struktur-pengurus', badge: 'Tim' },
        {
            label: completedCount > 0 ? 'Kegiatan Terlaksana' : 'Agenda Berjalan',
            value: completedCount > 0 ? completedCount : activities.length,
            note: completedCount > 0 ? 'Program & event selesai' : 'Aktif & siap diikuti',
            href: '/kegiatan',
            badge: completedCount === 0 && activities.length > 0 ? 'Live' : 'Event',
            accent: true,
        },
        { label: 'Mitra & UMKM', value: stats?.partners ?? 0, note: 'Kolaborasi ekonomi lokal', href: '/mitra', badge: 'Kolab' },
    ];

    const bands = [
        activities.length > 0 && {
            key: 'activities',
            eyebrow: 'Agenda & Kegiatan',
            title: 'Gas ikut kegiatan terdekat',
            href: '/kegiatan',
            label: 'Semua kegiatan',
            node: <div className={gridLayout(activities.length, 3)}>{activities.map((a) => <ActivityCard key={a.slug} a={a} />)}</div>,
        },
        news.length > 0 && {
            key: 'news',
            eyebrow: 'Update & Cerita',
            title: 'Kabar terbaru dari lapangan',
            href: '/berita',
            label: 'Semua berita',
            node: <div className={gridLayout(news.length, 3)}>{news.map((n) => <NewsCard key={n.slug} n={n} />)}</div>,
        },
        albums.length > 0 && {
            key: 'albums',
            eyebrow: 'Dokumentasi',
            title: 'Momen & galeri aksi',
            href: '/galeri',
            label: 'Semua album',
            node: <div className={gridLayout(albums.length, 3, 'grid grid-cols-2 gap-4')}>{albums.map((a) => <AlbumCard key={a.id} a={a} />)}</div>,
        },
        partners.length > 0 && {
            key: 'partners',
            eyebrow: 'Jejaring Lokal',
            title: 'Mitra & UMKM bareng kami',
            href: '/mitra',
            label: 'Semua mitra',
            node: <div className={gridLayout(partners.length, 4, 'grid gap-4')}>{partners.map((p) => <PartnerCard key={p.slug} p={p} />)}</div>,
        },
    ].filter(Boolean);

    return (
        <PublicLayout>
            <section className="relative border-b" style={{ borderColor: 'var(--aw-border)' }}>
                <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:py-14">
                    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                        <div className="space-y-5 lg:col-span-7">
                            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--aw-border)] bg-[var(--aw-surface-alt)] px-3.5 py-1 font-mono text-[11px] font-black tracking-wider text-[var(--aw-ink)] uppercase">
                                <span className="h-2 w-2 rounded-full bg-[var(--aw-accent)]" aria-hidden="true" />
                                <span>{siteName}</span>
                            </div>
                            <h1 className="text-4xl font-black leading-[0.94] tracking-tight text-[var(--aw-ink)] uppercase sm:text-6xl lg:text-[4.1rem]">
                                Satu tujuan,<br /><span className="text-[var(--aw-accent)]">satu langkah.</span>
                            </h1>
                            <p className="max-w-lg text-sm leading-relaxed text-[var(--aw-muted)] sm:text-base">{description}</p>
                            <div className="flex flex-wrap items-center gap-3 pt-1">
                                <Link href="/kegiatan" className="awo-brutal-btn inline-flex items-center gap-2 rounded-full bg-[var(--aw-accent)] px-6 py-3 text-xs font-black tracking-wider text-[var(--aw-accent-ink)] uppercase sm:text-sm">
                                    <span>Jelajah Agenda</span><span aria-hidden="true">→</span>
                                </Link>
                                <Link href="/kontak" className="awo-brutal-btn inline-flex items-center gap-2 rounded-full bg-[var(--aw-surface)] px-6 py-3 text-xs font-black tracking-wider text-[var(--aw-ink)] uppercase sm:text-sm">
                                    <span>Gabung &amp; Kolab</span>
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <HeroSpotlight
                                items={spotlightItems}
                                site={site}
                                siteName={siteName}
                                description={description}
                                phaseLabel={phaseLabel}
                            />
                        </div>
                    </div>
                </div>
            </section>

            <div className="awo-marquee-wrap overflow-hidden border-b py-3 select-none" style={{ borderColor: 'var(--aw-border)', backgroundColor: 'var(--aw-ticker-bg)', color: 'var(--aw-ticker-ink)' }}>
                <div className="awo-marquee-track flex w-max items-center">
                    {[...VIBES, ...VIBES].map((item, idx) => (
                        <span key={`${item}-${idx}`} className="mx-5 inline-flex items-center gap-5 font-mono text-xs font-black tracking-[0.18em] uppercase sm:text-sm">
                            <span>{item}</span><span className="opacity-60" aria-hidden="true">◆</span>
                        </span>
                    ))}
                </div>
            </div>

            <section className="border-b" style={{ borderColor: 'var(--aw-border)' }}>
                <div className="mx-auto grid max-w-6xl gap-4 px-4 py-7 sm:grid-cols-3 sm:px-6 sm:py-9">
                    {statItems.map((item) => (
                        <Link key={item.label} href={item.href} className="awo-brutal-box group flex items-center justify-between gap-3 rounded-2xl bg-[var(--aw-surface)] p-5 transition hover:-translate-y-0.5">
                            <div>
                                <span className="block font-mono text-3xl font-black leading-none tabular-nums tracking-tight sm:text-4xl" style={{ color: item.accent ? 'var(--aw-accent)' : 'var(--aw-ink)' }}>
                                    {item.value}
                                </span>
                                <span className="mt-2 block text-xs font-black tracking-wider text-[var(--aw-ink)] uppercase">{item.label}</span>
                                <span className="mt-0.5 block text-xs text-[var(--aw-muted)]">{item.note}</span>
                            </div>
                            <span className="shrink-0 rounded-full bg-[var(--aw-surface-alt)] px-3 py-1 font-mono text-[11px] font-black text-[var(--aw-ink)] uppercase transition group-hover:bg-[var(--aw-accent-2)] group-hover:text-[var(--aw-accent-2-ink)]">
                                {item.badge}
                            </span>
                        </Link>
                    ))}
                </div>
            </section>

            <div>
                {bands.map((b, i) => (
                    <Band key={b.key} eyebrow={b.eyebrow} title={b.title} href={b.href} label={b.label} alt={i % 2 === 1}>
                        {b.node}
                    </Band>
                ))}
                {!hasContent && (
                    <Section>
                        <div className="awo-brutal-box rounded-2xl border-dashed bg-[var(--aw-surface)] px-6 py-12 text-center">
                            <p className="text-sm font-black text-[var(--aw-ink)] uppercase">Konten publik {siteName} sedang disiapkan.</p>
                            <p className="mt-1 text-xs text-[var(--aw-muted)]">Nantikan agenda, dokumentasi, dan kabar terbaru segera di halaman ini.</p>
                        </div>
                    </Section>
                )}
            </div>

            <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
                <div className="awo-brutal-box flex flex-col justify-between gap-5 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8" style={{ backgroundColor: 'var(--aw-ink)', color: 'var(--aw-bg)' }}>
                    <div className="max-w-xl space-y-1.5">
                        <p className="font-mono text-[11px] font-black tracking-widest uppercase" style={{ color: 'var(--aw-accent-2)' }}>Terbuka untuk Kolaborasi</p>
                        <h2 className="text-xl font-black leading-tight sm:text-2xl">Punya ide event, brand lokal, atau mau ikut gerak bareng?</h2>
                        <p className="text-xs opacity-80 sm:text-sm">Nggak perlu ribet bikin proposal tebal dulu — ngobrol santai bareng tim dan kita rancang bareng.</p>
                    </div>
                    <Link href="/kontak" className="awo-brutal-btn shrink-0 rounded-full px-6 py-3 text-center text-xs font-black tracking-wider uppercase whitespace-nowrap sm:text-sm" style={{ backgroundColor: 'var(--aw-accent-2)', color: 'var(--aw-accent-2-ink)', borderColor: 'var(--aw-bg)' }}>
                        Mulai Kolaborasi →
                    </Link>
                </div>
            </section>
        </PublicLayout>
    );
}