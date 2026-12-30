import { Link } from '@inertiajs/react';
import { formatWhen } from '@/Components/SiteCards';

export default function HeroSpotlight({ featured, site, siteName, description, phaseLabel }) {
    if (!featured) {
        return (
            <div className="awo-brutal-box overflow-hidden rounded-2xl bg-[var(--aw-surface)]">
                {site?.hero ? (
                    <img src={site.hero} alt={siteName} className="h-56 w-full object-cover sm:h-64" />
                ) : (
                    <div
                        className="flex h-48 items-end p-5 text-white"
                        style={{ background: 'linear-gradient(135deg, #1E3A5F 0%, #102136 100%)' }}
                    >
                        <p className="text-2xl font-black leading-tight uppercase">{siteName}</p>
                    </div>
                )}
                <div className="space-y-3 p-5">
                    <span className="inline-flex rounded-full bg-[var(--aw-accent-2)] px-3 py-1 text-xs font-black text-[var(--aw-accent-2-ink)]">
                        Open Kolaborasi
                    </span>
                    <p className="text-sm leading-relaxed text-[var(--aw-muted)]">{description}</p>
                    <Link
                        href="/kontak"
                        className="awo-brutal-btn inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--aw-accent)] px-4 py-2.5 text-xs font-black text-[var(--aw-accent-ink)] uppercase"
                    >
                        <span>Gabung &amp; Kolab</span>
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>
            </div>
        );
    }

    const title = featured.title || 'Agenda Terdekat';
    const place = featured.location || null;
    const cover = featured.flyer || null;
    const dateText = formatWhen(featured.when);
    const phase = featured.phase || 'running';
    const badgeText = phaseLabel?.[phase] || 'Sedang berlangsung';
    const href = featured.slug ? `/kegiatan/${featured.slug}` : '/kegiatan';

    return (
        <div className="awo-brutal-box overflow-hidden rounded-2xl bg-[var(--aw-surface)]">
            <div className="relative overflow-hidden bg-[#0F0F0E]">
                {cover ? (
                    <div className="relative h-60 w-full overflow-hidden bg-[#0F0F0E] sm:h-64">
                        <img
                            src={cover}
                            alt=""
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-xl"
                        />
                        <img
                            src={cover}
                            alt={`Flyer ${title}`}
                            className="relative z-10 h-full w-full object-contain py-2"
                        />
                    </div>
                ) : (
                    <div
                        className="flex h-40 w-full flex-col items-center justify-center text-white sm:h-44"
                        style={{ background: 'linear-gradient(135deg, #1E3A5F 0%, #102136 60%, #264B73 100%)' }}
                    >
                        <span className="font-mono text-4xl font-black leading-none tabular-nums">
                            {featured.day}
                        </span>
                        <span className="mt-1 font-mono text-xs font-black tracking-widest uppercase opacity-85">
                            {featured.month}
                        </span>
                    </div>
                )}

                <span
                    className="absolute left-3.5 top-3.5 z-20 inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold shadow-sm"
                    style={{
                        backgroundColor: phase === 'running' ? '#22C55E' : 'var(--aw-accent-2)',
                        color: phase === 'running' ? '#06210E' : 'var(--aw-accent-2-ink)',
                    }}
                >
                    {badgeText}
                </span>
            </div>

            <div className="space-y-3.5 p-4 sm:p-5">
                <div>
                    <p className="font-mono text-[10px] font-black tracking-widest text-[var(--aw-accent)] uppercase">
                        Event Utama
                    </p>
                    <h2 className="mt-0.5 line-clamp-2 text-lg font-black leading-snug tracking-tight text-[var(--aw-ink)] sm:text-xl">
                        {title}
                    </h2>
                </div>

                {(dateText || place) && (
                    <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
                        {dateText && (
                            <div className="rounded-xl bg-[var(--aw-surface-alt)] p-3">
                                <p className="font-semibold text-[var(--aw-muted)]">Periode</p>
                                <p className="mt-0.5 font-bold tabular-nums text-[var(--aw-ink)]">{dateText}</p>
                            </div>
                        )}
                        {place && (
                            <div className="rounded-xl bg-[var(--aw-surface-alt)] p-3">
                                <p className="font-semibold text-[var(--aw-muted)]">Lokasi</p>
                                <p className="mt-0.5 font-bold text-[var(--aw-ink)]">{place}</p>
                            </div>
                        )}
                    </div>
                )}

                <div className="flex items-center gap-2 pt-0.5">
                    <Link
                        href={href}
                        className="awo-brutal-btn flex-1 rounded-full bg-[var(--aw-accent)] px-4 py-2.5 text-center text-xs font-black text-[var(--aw-accent-ink)] uppercase"
                    >
                        Ikut / Lihat Detail →
                    </Link>
                    <Link
                        href="/kegiatan"
                        className="awo-brutal-btn rounded-full bg-[var(--aw-surface-alt)] px-4 py-2.5 text-xs font-bold text-[var(--aw-ink)]"
                    >
                        Semua
                    </Link>
                </div>
            </div>
        </div>
    );
}