import { Link } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { formatWhen } from '@/Components/SiteCards';

export default function HeroSpotlight({
    items = [],
    featured = null,
    site,
    siteName,
    description,
    phaseLabel,
}) {
    const list = items.length > 0 ? items : featured ? [featured] : [];
    const hasMultiple = list.length > 1;

    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const touchStartX = useRef(null);

    const safeIndex = list.length > 0 ? index % list.length : 0;
    const current = list[safeIndex] || null;

    useEffect(() => {
        if (!hasMultiple || paused) return undefined;
        const timer = window.setInterval(() => {
            setIndex((prev) => (prev + 1) % list.length);
        }, 5000);
        return () => window.clearInterval(timer);
    }, [hasMultiple, paused, list.length]);

    const goPrev = () => setIndex((prev) => (prev - 1 + list.length) % list.length);
    const goNext = () => setIndex((prev) => (prev + 1) % list.length);

    const onTouchStart = (e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
    };

    const onTouchEnd = (e) => {
        if (!hasMultiple || touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) < 40) return;
        if (delta < 0) goNext();
        else goPrev();
    };

    if (!current) {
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

    const title = current.title || 'Agenda Terdekat';
    const place = current.location || null;
    const cover = current.flyer || null;
    const dateText = formatWhen(current.when);
    const phase = current.phase || 'running';
    const badgeText = phaseLabel?.[phase] || 'Sedang berlangsung';
    const href = current.slug ? `/kegiatan/${current.slug}` : '/kegiatan';

    return (
        <div
            className="awo-brutal-box overflow-hidden rounded-2xl bg-[var(--aw-surface)]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
        >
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
                            key={current.slug || safeIndex}
                            src={cover}
                            alt={`Flyer ${title}`}
                            className="relative z-10 h-full w-full object-contain py-2 transition-opacity duration-300"
                        />
                    </div>
                ) : (
                    <div
                        className="flex h-60 w-full flex-col items-center justify-center text-white sm:h-64"
                        style={{ background: 'linear-gradient(135deg, #1E3A5F 0%, #102136 60%, #264B73 100%)' }}
                    >
                        <span className="font-mono text-4xl font-black leading-none tabular-nums">
                            {current.day}
                        </span>
                        <span className="mt-1 font-mono text-xs font-black tracking-widest uppercase opacity-85">
                            {current.month}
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

                {hasMultiple && (
                    <span className="absolute right-3.5 top-3.5 z-20 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[11px] font-black tabular-nums text-white backdrop-blur-sm">
                        {safeIndex + 1}/{list.length}
                    </span>
                )}

                {hasMultiple && (
                    <>
                        <button
                            type="button"
                            onClick={goPrev}
                            aria-label="Event sebelumnya"
                            className="absolute left-2.5 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-sm font-black text-white backdrop-blur-sm transition hover:bg-black/85"
                        >
                            ‹
                        </button>
                        <button
                            type="button"
                            onClick={goNext}
                            aria-label="Event berikutnya"
                            className="absolute right-2.5 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-sm font-black text-white backdrop-blur-sm transition hover:bg-black/85"
                        >
                            ›
                        </button>
                    </>
                )}
            </div>

            <div className="space-y-3.5 p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        <p className="font-mono text-[10px] font-black tracking-widest text-[var(--aw-accent)] uppercase">
                            {hasMultiple ? 'Event Berjalan' : 'Event Utama'}
                        </p>
                        <h2 className="mt-0.5 line-clamp-2 text-lg font-black leading-snug tracking-tight text-[var(--aw-ink)] sm:text-xl">
                            {title}
                        </h2>
                    </div>

                    {hasMultiple && (
                        <div className="mt-1 flex shrink-0 items-center gap-1.5" role="tablist" aria-label="Pilih event">
                            {list.map((ev, i) => {
                                const active = i === safeIndex;
                                return (
                                    <button
                                        key={ev.slug || i}
                                        type="button"
                                        role="tab"
                                        aria-selected={active}
                                        aria-label={`Lihat event ${i + 1}: ${ev.title}`}
                                        onClick={() => setIndex(i)}
                                        className="h-2 cursor-pointer rounded-full transition-all"
                                        style={{
                                            width: active ? '20px' : '8px',
                                            backgroundColor: active ? 'var(--aw-accent)' : 'var(--aw-surface-alt)',
                                        }}
                                    />
                                );
                            })}
                        </div>
                    )}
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