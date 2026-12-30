import { Link } from '@inertiajs/react';
import { phaseLabel } from '@/Components/PublicLayout';

const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

const parseDmy = (str) => {
    const m = str.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?$/);
    if (!m) return null;
    const day = Number(m[1]);
    const monthIdx = Number(m[2]) - 1;
    const year = m[3];
    if (monthIdx < 0 || monthIdx > 11) return null;
    const time = m[4] && m[5] ? `${m[4].padStart(2, '0')}.${m[5]}` : null;
    return {
        date: `${day} ${MONTHS_ID[monthIdx]} ${year}`,
        time,
    };
};

/**
 * Mengubah format mentah "01/12/2026 10:28 - 27/02/2027 10:28"
 * menjadi "1 Des 2026 – 27 Feb 2027" yang lebih ramah dibaca.
 */
export function formatWhen(raw) {
    if (!raw) return null;
    const parts = String(raw).split(/\s*[-–]\s*/);

    if (parts.length === 2) {
        const start = parseDmy(parts[0]);
        const end = parseDmy(parts[1]);
        if (start && end) {
            if (start.date === end.date) {
                if (start.time && end.time) return `${start.date} · ${start.time} – ${end.time}`;
                return start.time ? `${start.date} · ${start.time}` : start.date;
            }
            return `${start.date} – ${end.date}`;
        }
    }

    const single = parseDmy(String(raw));
    if (single) {
        return single.time ? `${single.date} · ${single.time}` : single.date;
    }

    return String(raw);
}

function PhasePill({ phase }) {
    const label = phaseLabel?.[phase] || phase || 'Agenda';
    const styles =
        phase === 'running'
            ? { backgroundColor: '#22C55E', color: '#06210E' }
            : phase === 'upcoming'
              ? { backgroundColor: 'var(--aw-accent-2)', color: 'var(--aw-accent-2-ink)' }
              : { backgroundColor: 'var(--aw-surface-alt)', color: 'var(--aw-muted)' };

    return (
        <span
            className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide"
            style={styles}
        >
            {label}
        </span>
    );
}

export function ActivityCard({ a }) {
    const whenText = formatWhen(a.when);

    return (
        <Link
            href={`/kegiatan/${a.slug}`}
            className="awo-brutal-box group flex flex-col overflow-hidden rounded-2xl bg-[var(--aw-surface)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--aw-accent)] sm:flex-row"
        >
            {a.flyer ? (
                <div className="aspect-[4/5] w-full shrink-0 self-stretch bg-[#0F0F0E] sm:w-40">
                    <img
                        src={a.flyer}
                        alt={`Flyer ${a.title}`}
                        loading="lazy"
                        className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                    />
                </div>
            ) : (
                <div className="flex shrink-0 flex-col items-center justify-center bg-[var(--aw-accent)] px-4 py-5 text-[var(--aw-accent-ink)] sm:w-36">
                    <span className="font-mono text-4xl font-black leading-none tabular-nums">
                        {a.day}
                    </span>
                    <span className="mt-1 font-mono text-xs font-black tracking-widest uppercase">
                        {a.month}
                    </span>
                </div>
            )}

            <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 p-5">
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <PhasePill phase={a.phase} />
                        {a.division && (
                            <span className="rounded-full bg-[var(--aw-surface-alt)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--aw-muted)]">
                                {a.division}
                            </span>
                        )}
                    </div>

                    <h3 className="mt-3 text-base font-black leading-snug tracking-tight text-[var(--aw-ink)] transition-colors group-hover:text-[var(--aw-accent)] sm:text-lg">
                        {a.title}
                    </h3>

                    <div className="mt-3 space-y-1.5 text-xs font-semibold sm:text-sm">
                        {whenText && (
                            <p className="tabular-nums text-[var(--aw-ink)]">{whenText}</p>
                        )}
                        {a.location && (
                            <p className="text-[var(--aw-muted)]">{a.location}</p>
                        )}
                    </div>
                </div>

                <div
                    className="flex items-center justify-between border-t pt-3 font-mono text-xs font-black uppercase"
                    style={{ borderColor: 'var(--aw-surface-alt)' }}
                >
                    <span className="text-[var(--aw-accent)] transition-transform group-hover:translate-x-0.5">
                        Lihat Detail →
                    </span>
                </div>
            </div>
        </Link>
    );
}

export function NewsCard({ n }) {
    return (
        <Link
            href={`/berita/${n.slug}`}
            className="awo-brutal-box group flex flex-col overflow-hidden rounded-2xl bg-[var(--aw-surface)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--aw-accent)]"
        >
            <div className="aspect-[16/9] overflow-hidden bg-[#0F0F0E]">
                {n.cover ? (
                    <img
                        src={n.cover}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center bg-[var(--aw-surface-alt)] font-mono text-xs font-bold tracking-widest text-[var(--aw-muted)] uppercase">
                        No Cover
                    </div>
                )}
            </div>
            <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                    <h3 className="text-base font-black leading-snug text-[var(--aw-ink)] transition-colors group-hover:text-[var(--aw-accent)]">
                        {n.title}
                    </h3>
                    {n.excerpt && (
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--aw-muted)] sm:text-sm">
                            {n.excerpt}
                        </p>
                    )}
                </div>
                {n.published_at && (
                    <p className="mt-3 font-mono text-[11px] font-bold tabular-nums text-[var(--aw-muted)]">
                        {n.published_at}
                    </p>
                )}
            </div>
        </Link>
    );
}

export function AlbumCard({ a }) {
    return (
        <Link
            href={`/galeri/${a.id}`}
            className="awo-brutal-box group block overflow-hidden rounded-2xl bg-[var(--aw-surface)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--aw-accent)]"
        >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#0F0F0E]">
                {a.cover ? (
                    <img
                        src={a.cover}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center bg-[var(--aw-surface-alt)] text-xs font-semibold text-[var(--aw-muted)]">
                        Belum ada foto
                    </div>
                )}
            </div>
            <div className="p-4">
                <h3 className="text-sm font-black leading-snug text-[var(--aw-ink)] transition-colors group-hover:text-[var(--aw-accent)]">
                    {a.title}
                </h3>
                {a.date && (
                    <p className="mt-1 font-mono text-[11px] font-bold tabular-nums text-[var(--aw-muted)]">
                        {a.date}
                    </p>
                )}
            </div>
        </Link>
    );
}

export function PartnerCard({ p }) {
    return (
        <Link
            href={`/mitra/${p.slug}`}
            className="awo-brutal-box group flex items-center gap-4 rounded-2xl bg-[var(--aw-surface)] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-[var(--aw-accent)]"
        >
            {p.logo ? (
                <img
                    src={p.logo}
                    alt=""
                    loading="lazy"
                    className="h-14 w-14 shrink-0 rounded-xl border border-[var(--aw-border)] object-cover"
                />
            ) : (
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[var(--aw-ink)] font-mono text-lg font-black text-[var(--aw-accent-2)]">
                    {p.name.slice(0, 1).toUpperCase()}
                </span>
            )}
            <div className="min-w-0">
                <h3 className="truncate text-sm font-black leading-tight text-[var(--aw-ink)] transition-colors group-hover:text-[var(--aw-accent)]">
                    {p.name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[var(--aw-muted)]">
                    {p.type_label}
                    {p.sector ? ` · ${p.sector}` : ''}
                    {p.city ? ` · ${p.city}` : ''}
                </p>
                {p.blurb && (
                    <p className="mt-1.5 line-clamp-2 text-xs text-[var(--aw-muted)]">
                        {p.blurb}
                    </p>
                )}
            </div>
        </Link>
    );
}

export function Empty({ children }) {
    return (
        <div
            className="rounded-2xl border border-dashed bg-[var(--aw-surface)] px-6 py-12 text-center"
            style={{ borderColor: 'var(--aw-border)' }}
        >
            <span
                className="mx-auto mb-2.5 block h-1.5 w-10 rounded-full bg-[var(--aw-accent)]"
                aria-hidden="true"
            />
            <p className="text-sm font-bold text-[var(--aw-muted)]">{children}</p>
        </div>
    );
}