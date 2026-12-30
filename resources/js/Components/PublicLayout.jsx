import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { cx } from '@/Components/ui';
import SocialLinks from '@/Components/SocialLinks';
import SiteFooter from '@/Components/SiteFooter';

export { SocialLinks };

const NAV = [
    ['/', 'Beranda'],
    ['/tentang', 'Tentang'],
    ['/galeri', 'Galeri'],
    ['/dokumen', 'Dokumen'],
    ['/kontak', 'Kontak'],
];

const getInitialTheme = () => {
    if (typeof window === 'undefined') return 'zine';
    const saved = window.localStorage.getItem('aw_theme');
    if (saved === 'zine' || saved === 'night') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'zine';
};

export default function PublicLayout({ title, children }) {
    const { props, url } = usePage();
    const { site, meta, auth, flash } = props;
    const [open, setOpen] = useState(false);
    const [theme, setTheme] = useState('zine');

    useEffect(() => {
        const initial = getInitialTheme();
        setTheme(initial);
        document.documentElement.dataset.theme = initial;
    }, []);

    const toggleTheme = () => {
        const next = theme === 'night' ? 'zine' : 'night';
        setTheme(next);
        document.documentElement.dataset.theme = next;
        window.localStorage.setItem('aw_theme', next);
    };

    const isNight = theme === 'night';
    const active = (href) => (href === '/' ? url === '/' : url.startsWith(href));
    const siteName = site?.name || 'Arek Wetan Organizer';
    const artworkBg = '/images/awo-hero-scene.webp';

    return (
        <div className="awo-canvas flex min-h-screen flex-col selection:bg-[var(--aw-accent)] selection:text-[var(--aw-accent-ink)]">
            <Head title={title ? `${title} | ${siteName}` : siteName}>
                {meta?.description && <meta name="description" content={meta.description} />}
            </Head>

            <header
                className="sticky top-0 z-30 border-b backdrop-blur-md transition-colors duration-200"
                style={{ backgroundColor: 'var(--aw-header-bg)', borderColor: 'var(--aw-border)' }}
            >
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
                    <Link href="/" className="group flex min-w-0 items-center gap-2.5">
                        {site?.logo ? (
                            <img src={site.logo} alt="" className="awo-brutal-box h-9 w-9 shrink-0 rounded-xl object-cover" />
                        ) : (
                            <span className="awo-brutal-box flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--aw-ink)] font-mono text-sm font-black text-[var(--aw-bg)]">
                                {siteName.slice(0, 1)}
                            </span>
                        )}
                        <div className="min-w-0 leading-none">
                            <span className="block truncate text-xs font-black tracking-tight text-[var(--aw-ink)] uppercase transition group-hover:text-[var(--aw-accent)] sm:text-sm">
                                {siteName}
                            </span>
                            <span className="mt-0.5 hidden font-mono text-[10px] font-bold tracking-widest text-[var(--aw-muted)] uppercase xl:block">
                                Satu Tujuan, Satu Langkah
                            </span>
                        </div>
                    </Link>

                    <nav aria-label="Menu utama" className="hidden items-center gap-0.5 lg:flex">
                        {NAV.map(([href, label]) => (
                            <Link
                                key={href}
                                href={href}
                                aria-current={active(href) ? 'page' : undefined}
                                className={cx(
                                    'rounded-full px-2.5 py-1.5 text-xs font-bold tracking-wide transition-colors xl:px-3.5',
                                    active(href)
                                        ? 'bg-[var(--aw-ink)] text-[var(--aw-bg)]'
                                        : 'text-[var(--aw-muted)] hover:bg-[var(--aw-surface-alt)] hover:text-[var(--aw-ink)]',
                                )}
                            >
                                {label}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex shrink-0 items-center gap-2">
                        <div className="hidden items-center lg:flex">
                            <SocialLinks site={site} variant="surface" compact />
                        </div>

                        <span className="hidden h-5 w-px opacity-25 lg:block" style={{ backgroundColor: 'var(--aw-ink)' }} aria-hidden="true" />

                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label={isNight ? 'Ganti ke mode Street Zine' : 'Ganti ke Night Mode'}
                            title={isNight ? 'Ganti ke Street Zine (Terang)' : 'Ganti ke Night Mode (Gelap)'}
                            className="awo-brutal-btn inline-flex items-center gap-1.5 rounded-full bg-[var(--aw-surface-alt)] px-3 py-1.5 text-xs font-bold text-[var(--aw-ink)]"
                        >
                            {isNight ? (
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-3.5 w-3.5">
                                    <circle cx="12" cy="12" r="4" />
                                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                                </svg>
                            ) : (
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-3.5 w-3.5">
                                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                                </svg>
                            )}
                            <span className="hidden sm:inline">{isNight ? 'Zine' : 'Night'}</span>
                        </button>

                        <Link
                            href={auth?.user ? '/dashboard' : '/login'}
                            className="awo-brutal-btn rounded-full bg-[var(--aw-accent-2)] px-4 py-1.5 text-xs font-black tracking-wide text-[var(--aw-accent-2-ink)] whitespace-nowrap"
                        >
                            {auth?.user ? 'login member ↗' : 'Masuk ↗'}
                        </Link>

                        <button
                            type="button"
                            onClick={() => setOpen(!open)}
                            aria-expanded={open}
                            aria-controls="public-menu"
                            className="awo-brutal-btn rounded-full bg-[var(--aw-surface)] px-3 py-1.5 text-xs font-black text-[var(--aw-ink)] lg:hidden"
                        >
                            {open ? 'Tutup' : 'Menu'}
                        </button>
                    </div>
                </div>

                {open && (
                    <nav
                        id="public-menu"
                        aria-label="Menu seluler"
                        className="border-t px-4 py-4 lg:hidden"
                        style={{ backgroundColor: 'var(--aw-surface)', borderColor: 'var(--aw-border)' }}
                    >
                        <div className="space-y-1.5">
                            {NAV.map(([href, label]) => (
                                <Link
                                    key={href}
                                    href={href}
                                    onClick={() => setOpen(false)}
                                    className={cx(
                                        'block rounded-xl px-3.5 py-2.5 text-sm font-extrabold tracking-wide transition-colors',
                                        active(href)
                                            ? 'bg-[var(--aw-accent-2)] text-[var(--aw-accent-2-ink)]'
                                            : 'text-[var(--aw-ink)] hover:bg-[var(--aw-surface-alt)]',
                                    )}
                                >
                                    {label}
                                </Link>
                            ))}
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--aw-border)' }}>
                            <span className="font-mono text-[11px] font-bold text-[var(--aw-muted)] uppercase">Ikutin kami</span>
                            <SocialLinks site={site} variant="surface" />
                        </div>
                    </nav>
                )}
            </header>

            <main className="relative flex-1 overflow-x-clip">
                <img
                    src={artworkBg}
                    onError={(e) => {
                        if (site?.hero && e.currentTarget.src !== site.hero) {
                            e.currentTarget.src = site.hero;
                        } else {
                            e.currentTarget.style.display = 'none';
                        }
                    }}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover object-center transition-opacity duration-300"
                    style={{ opacity: 'var(--aw-art-opacity)' }}
                />

                <div className="relative z-10">
                    {flash?.success && (
                        <div role="status" className="mx-auto max-w-6xl px-4 pt-5 sm:px-6">
                            <p className="awo-brutal-box rounded-xl bg-[var(--aw-accent-2)] px-4 py-3 text-xs font-black text-[var(--aw-accent-2-ink)]">
                                {flash.success}
                            </p>
                        </div>
                    )}
                    {children}
                </div>
            </main>

            <SiteFooter site={site} siteName={siteName} />
        </div>
    );
}

export function Section({ title, eyebrow, action, children, className }) {
    return (
        <section className={cx('mx-auto max-w-6xl px-4 py-10 sm:px-6', className)}>
            {(title || action) && (
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        {eyebrow && (
                            <p className="mb-1 font-mono text-[11px] font-black tracking-widest text-[var(--aw-accent)] uppercase">
                                {eyebrow}
                            </p>
                        )}
                        {title && (
                            <div className="inline-flex items-center gap-2.5">
                                <span className="h-3 w-3 shrink-0 rounded-sm bg-[var(--aw-accent)]" aria-hidden="true" />
                                <h2 className="text-xl font-black tracking-tight text-[var(--aw-ink)] uppercase sm:text-2xl">
                                    {title}
                                </h2>
                            </div>
                        )}
                    </div>
                    {action}
                </div>
            )}
            {children}
        </section>
    );
}

export const phaseLabel = { upcoming: 'Akan datang', running: 'Sedang berlangsung', done: 'Selesai' };
export const phaseTone = { upcoming: 'amber', running: 'green', done: 'neutral' };