import { cx } from '@/Components/ui';

export default function SocialLinks({ site, className, variant = 'footer', compact = false }) {
    const iconSize = compact ? 'h-3.5 w-3.5' : 'h-4 w-4';
    const items = [
        site?.instagram && {
            key: 'ig',
            href: `https://instagram.com/${site.instagram.replace(/^@/, '')}`,
            label: 'Instagram',
            title: `@${site.instagram.replace(/^@/, '')}`,
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={iconSize}>
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
            ),
        },
        site?.tiktok && {
            key: 'tt',
            href: site.tiktok.startsWith('http')
                ? site.tiktok
                : `https://www.tiktok.com/@${site.tiktok.replace(/^@/, '')}`,
            label: 'TikTok',
            title: `@${site.tiktok.replace(/^https?:\/\/(www\.)?tiktok\.com\/@?|^@/, '')}`,
            icon: (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconSize}>
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
            ),
        },
        site?.whatsapp_url && {
            key: 'wa',
            href: site.whatsapp_url,
            label: 'WhatsApp',
            title: site.whatsapp ? `WhatsApp ${site.whatsapp}` : 'WhatsApp',
            icon: (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconSize}>
                    <path d="M12.03 2a9.82 9.82 0 0 0-8.43 14.8L2.25 22l5.33-1.4A9.84 9.84 0 1 0 12.03 2Zm5.72 13.94c-.24.68-1.4 1.3-1.92 1.38-.5.08-1.14.12-1.84-.1-.42-.14-.97-.31-1.68-.62-2.96-1.28-4.9-4.27-5.05-4.47-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.6-.37.8-.37.2 0 .4 0 .58.01.18.01.43-.07.67.51.24.6.82 2.01.9 2.16.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.34.08.12.08.7-.16 1.38Z" />
                </svg>
            ),
        },
        site?.youtube && {
            key: 'yt',
            href: site.youtube,
            label: 'YouTube',
            title: 'YouTube',
            icon: (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconSize}>
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                </svg>
            ),
        },
    ].filter(Boolean);

    if (!items.length) return null;

    const sizeClass = compact ? 'h-8 w-8 rounded-lg' : 'h-9 w-9 rounded-xl';
    const btnClass =
        variant === 'surface'
            ? `awo-brutal-btn inline-flex ${sizeClass} items-center justify-center bg-[var(--aw-surface)] text-[var(--aw-ink)] hover:bg-[var(--aw-accent-2)] hover:text-[var(--aw-accent-2-ink)]`
            : `inline-flex ${sizeClass} items-center justify-center border border-white/15 bg-white/[0.05] text-[var(--aw-footer-muted)] transition hover:-translate-y-0.5 hover:border-[var(--aw-footer-accent)] hover:text-[var(--aw-footer-accent)]`;

    return (
        <div className={cx(compact ? 'flex items-center gap-1.5' : 'flex flex-wrap items-center gap-2', className)}>
            {items.map((item) => (
                <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.title}
                    className={btnClass}
                >
                    {item.icon}
                </a>
            ))}
        </div>
    );
}