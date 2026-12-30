import { Link } from '@inertiajs/react';
import { useState } from 'react';
import SocialLinks from '@/Components/SocialLinks';

const FOOTER_LINKS = [
    {
        heading: 'Eksplor',
        links: [
            ['/tentang', 'Tentang'],
            ['/struktur-pengurus', 'Struktur'],
            ['/kegiatan', 'Kegiatan'],
            ['/berita', 'Berita'],
        ],
    },
    {
        heading: 'Arsip & Relasi',
        links: [
            ['/galeri', 'Galeri'],
            ['/dokumen', 'Dokumen'],
            ['/mitra', 'Mitra & UMKM'],
            ['/kontak', 'Kontak'],
        ],
    },
];

export default function SiteFooter({ site, siteName }) {
    const [quickEmail, setQuickEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (!quickEmail.trim()) return;
        setSubscribed(true);
        setQuickEmail('');
    };

    return (
        <footer
            className="relative z-10 border-t-2"
            style={{
                backgroundColor: 'var(--aw-footer-bg)',
                color: 'var(--aw-footer-ink)',
                borderColor: 'var(--aw-border)',
            }}
        >
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
                <div className="grid gap-10 lg:grid-cols-12">
                    <div className="space-y-4 lg:col-span-5">
                        <div
                            className="inline-flex items-center rounded-full border px-3 py-1 font-mono text-[10px] font-black tracking-widest uppercase"
                            style={{
                                borderColor: 'color-mix(in srgb, var(--aw-footer-accent) 45%, transparent)',
                                backgroundColor: 'color-mix(in srgb, var(--aw-footer-accent) 12%, transparent)',
                                color: 'var(--aw-footer-accent)',
                            }}
                        >
                            Arek Wetan Dispatch
                        </div>

                        <h2 className="text-2xl font-black tracking-tight uppercase">{siteName}</h2>

                        <p className="max-w-md text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--aw-footer-muted)' }}>
                            {site?.tagline ||
                                'Ruang kolaborasi, event kreatif, arsip kegiatan, dan jejaring anak muda yang gerak bareng.'}
                        </p>

                        <form onSubmit={handleSubscribe} className="flex max-w-md gap-2 pt-1">
                            <input
                                type="email"
                                value={quickEmail}
                                onChange={(e) => {
                                    setSubscribed(false);
                                    setQuickEmail(e.target.value);
                                }}
                                placeholder="Email kamu buat info event & update..."
                                aria-label="Email buat info event & update"
                                className="w-full rounded-xl border border-white/20 bg-white/[0.06] px-3.5 py-2.5 text-xs font-medium text-white placeholder:text-[#7A8B8C] focus:border-[var(--aw-footer-accent)] focus:outline-none"
                            />
                            <button
                                type="submit"
                                className="shrink-0 cursor-pointer rounded-xl px-4 py-2.5 text-xs font-black text-[#121212] uppercase transition hover:opacity-90"
                                style={{ backgroundColor: 'var(--aw-footer-accent)' }}
                            >
                                Join
                            </button>
                        </form>

                        {subscribed && (
                            <p className="font-mono text-xs font-bold" style={{ color: 'var(--aw-footer-accent)' }}>
                                // Email kamu sudah tercatat untuk info update berikutnya.
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
                        {FOOTER_LINKS.map((group) => (
                            <div key={group.heading}>
                                <p className="font-mono text-xs font-black tracking-widest uppercase" style={{ color: 'var(--aw-footer-accent)' }}>
                                    {group.heading}
                                </p>
                                <ul className="mt-3.5 space-y-2 text-sm" style={{ color: 'var(--aw-footer-muted)' }}>
                                    {group.links.map(([href, label]) => (
                                        <li key={href}>
                                            <Link href={href} className="transition hover:text-white">
                                                {label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                        <div className="col-span-2 sm:col-span-1">
                            <p className="font-mono text-xs font-black tracking-widest uppercase" style={{ color: 'var(--aw-footer-accent)' }}>
                                Media Sosial
                            </p>
                            <SocialLinks site={site} className="mt-4" />
                        </div>
                    </div>
                </div>

                {(site?.address || site?.email || site?.phone || site?.maps_url) && (
                    <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/10 pt-5 font-mono text-xs" style={{ color: 'var(--aw-footer-muted)' }}>
                        <div className="flex flex-wrap items-center gap-3">
                            {site?.address && (
                                site?.maps_url ? (
                                    <a href={site.maps_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-white">
                                        <span>{site.address}</span>
                                        <span className="font-bold" style={{ color: 'var(--aw-footer-accent)' }}>↗</span>
                                    </a>
                                ) : (
                                    <span>{site.address}</span>
                                )
                            )}
                            {!site?.address && site?.maps_url && (
                                <a href={site.maps_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold hover:underline" style={{ color: 'var(--aw-footer-accent)' }}>
                                    <span>Lihat Lokasi di Peta</span>
                                    <span>↗</span>
                                </a>
                            )}
                        </div>
                        <div className="flex flex-wrap items-center gap-4 tabular-nums">
                            {site?.email && (
                                <a href={`mailto:${site.email}`} className="transition hover:text-white">
                                    {site.email}
                                </a>
                            )}
                            {site?.phone && <span>{site.phone}</span>}
                        </div>
                    </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-xs text-[#7A8B8C]">
                    <p>© {new Date().getFullYear()} {siteName}. All rights reserved.</p>
                    <p className="font-semibold" style={{ color: 'var(--aw-footer-muted)' }}>
                        Built for young movers &amp; local energy.
                    </p>
                </div>
            </div>
        </footer>
    );
}