import { useState } from 'react';
import PublicLayout, { Section } from '@/Components/PublicLayout';
import PageHero from '@/Components/PageHero';
import { Empty } from '@/Components/SiteCards';
import { cx } from '@/Components/ui';

function initials(name) {
    return name
        ? name
              .split(/\s+/)
              .slice(0, 2)
              .map((w) => w[0])
              .join('')
              .toUpperCase()
        : '?';
}

function Person({ e, compact = false }) {
    return (
        <div className={cx('flex items-center gap-3', compact ? 'py-1.5' : 'py-2.5')}>
            {e.photo ? (
                <img
                    src={e.photo}
                    alt=""
                    loading="lazy"
                    className={cx(
                        'shrink-0 rounded-full border border-[var(--aw-border)] object-cover',
                        compact ? 'h-9 w-9' : 'h-11 w-11',
                    )}
                />
            ) : (
                <span
                    aria-hidden="true"
                    className={cx(
                        'flex shrink-0 items-center justify-center rounded-full bg-[var(--aw-ink)] font-mono font-black text-[var(--aw-accent-2)]',
                        compact ? 'h-9 w-9 text-xs' : 'h-11 w-11 text-sm',
                    )}
                >
                    {initials(e.name)}
                </span>
            )}
            <div className="min-w-0">
                <p className={cx('truncate font-black leading-tight text-[var(--aw-ink)]', compact ? 'text-xs' : 'text-sm')}>
                    {e.position}
                </p>
                <p className={cx('truncate text-[var(--aw-muted)]', compact ? 'text-xs' : 'text-sm')}>
                    {e.name ?? <span className="italic opacity-75">Nama tidak dipublikasikan</span>}
                </p>
            </div>
        </div>
    );
}

function OrgFlowchart({ period, leadership, divisions }) {
    return (
        <div className="space-y-8">
            {/* Node Akar: Struktural / Core Squad */}
            <div
                className="awo-brutal-box rounded-2xl p-5 sm:p-6"
                style={{ backgroundColor: 'var(--aw-ink)', color: 'var(--aw-bg)' }}
            >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3.5">
                    <div className="flex items-center gap-2.5">
                        <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: 'var(--aw-accent-2)' }}
                            aria-hidden="true"
                        />
                        <h2 className="text-base font-black tracking-tight uppercase sm:text-lg">
                            Struktural
                        </h2>
                        <span className="font-mono text-xs opacity-70">· Core Squad</span>
                    </div>
                    <span
                        className="rounded-full px-3 py-0.5 font-mono text-xs font-black"
                        style={{ backgroundColor: 'var(--aw-accent-2)', color: 'var(--aw-accent-2-ink)' }}
                    >
                        Periode {period}
                    </span>
                </div>

                {leadership.length > 0 ? (
                    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {leadership.map((e, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5"
                            >
                                {e.photo ? (
                                    <img
                                        src={e.photo}
                                        alt=""
                                        loading="lazy"
                                        className="h-10 w-10 shrink-0 rounded-full border border-white/25 object-cover"
                                    />
                                ) : (
                                    <span
                                        aria-hidden="true"
                                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-xs font-black"
                                        style={{ backgroundColor: 'var(--aw-accent)', color: 'var(--aw-accent-ink)' }}
                                    >
                                        {initials(e.name)}
                                    </span>
                                )}
                                <div className="min-w-0">
                                    <p
                                        className="truncate font-mono text-[11px] font-black tracking-wide uppercase"
                                        style={{ color: 'var(--aw-accent-2)' }}
                                    >
                                        {e.position}
                                    </p>
                                    <p className="truncate text-sm font-bold">
                                        {e.name ?? <span className="opacity-65">Nama tidak dipublikasikan</span>}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="mt-4 text-sm opacity-75">Data struktural belum diisi.</p>
                )}
            </div>

            {/* Cabang Divisi */}
            {divisions.length > 0 && (
                <div className="relative">
                    <div className="mb-6 flex flex-col items-center">
                        <div className="h-7 w-[2px]" style={{ backgroundColor: 'var(--aw-border)' }} aria-hidden="true" />
                        <span className="awo-brutal-box rounded-full bg-[var(--aw-accent-2)] px-4 py-1 font-mono text-[11px] font-black tracking-widest text-[var(--aw-accent-2-ink)] uppercase">
                            Divisi ({divisions.length})
                        </span>
                        <div className="h-6 w-[2px]" style={{ backgroundColor: 'var(--aw-border)' }} aria-hidden="true" />
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {divisions.map((d) => (
                            <div
                                key={d.name}
                                className="awo-brutal-box relative flex flex-col rounded-2xl bg-[var(--aw-surface)] p-5"
                            >
                                <span
                                    aria-hidden="true"
                                    className="mx-auto -mt-8 mb-3 flex h-3.5 w-3.5 rounded-full border-2"
                                    style={{
                                        borderColor: 'var(--aw-ink)',
                                        backgroundColor: 'var(--aw-accent)',
                                    }}
                                />

                                <div
                                    className="flex items-center justify-between gap-2 border-b pb-3"
                                    style={{ borderColor: 'var(--aw-border)' }}
                                >
                                    <div className="flex items-center gap-2.5">
                                        <span className="h-4 w-1.5 rounded-full bg-[var(--aw-accent)]" aria-hidden="true" />
                                        <h3 className="text-base font-black tracking-tight text-[var(--aw-ink)] uppercase">
                                            {d.name}
                                        </h3>
                                    </div>
                                    <span className="rounded-full bg-[var(--aw-surface-alt)] px-2.5 py-0.5 font-mono text-[11px] font-black tabular-nums text-[var(--aw-ink)]">
                                        {d.entries.length}
                                    </span>
                                </div>

                                <ul className="mt-3 space-y-1">
                                    {d.entries.map((e, i) => {
                                        const isLast = i === d.entries.length - 1;
                                        return (
                                            <li key={i} className="relative flex items-stretch gap-3">
                                                <div className="flex w-4 shrink-0 flex-col items-center" aria-hidden="true">
                                                    <span
                                                        className="mt-3.5 h-2.5 w-2.5 shrink-0 rounded-full"
                                                        style={{ backgroundColor: i === 0 ? 'var(--aw-accent)' : 'var(--aw-accent-2)' }}
                                                    />
                                                    {!isLast && (
                                                        <div
                                                            className="my-0.5 w-[2px] flex-1 opacity-30"
                                                            style={{ backgroundColor: 'var(--aw-ink)' }}
                                                        />
                                                    )}
                                                </div>

                                                <div className="min-w-0 flex-1 rounded-xl px-2 py-1 transition hover:bg-[var(--aw-surface-alt)]">
                                                    <Person e={e} compact />
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default function Structure({ period, leadership = [], divisions = [] }) {
    const [viewMode, setViewMode] = useState('diagram');

    return (
        <PublicLayout title="Struktur pengurus">
            <PageHero
                eyebrow="Bagan Kepengurusan"
                title="Struktur pengurus"
                description={period ? `Susunan pimpinan dan divisi aktif periode ${period}.` : 'Susunan kepengurusan organisasi.'}
                aside={
                    period && (
                        <div
                            role="group"
                            aria-label="Mode tampilan struktur"
                            className="awo-brutal-box inline-flex rounded-full bg-[var(--aw-surface)] p-1"
                        >
                            <button
                                type="button"
                                onClick={() => setViewMode('diagram')}
                                className={cx(
                                    'cursor-pointer rounded-full px-4 py-1.5 text-xs font-black transition',
                                    viewMode === 'diagram'
                                        ? 'bg-[var(--aw-ink)] text-[var(--aw-bg)]'
                                        : 'text-[var(--aw-muted)] hover:text-[var(--aw-ink)]',
                                )}
                            >
                                Diagram Alir
                            </button>
                            <button
                                type="button"
                                onClick={() => setViewMode('list')}
                                className={cx(
                                    'cursor-pointer rounded-full px-4 py-1.5 text-xs font-black transition',
                                    viewMode === 'list'
                                        ? 'bg-[var(--aw-ink)] text-[var(--aw-bg)]'
                                        : 'text-[var(--aw-muted)] hover:text-[var(--aw-ink)]',
                                )}
                            >
                                Daftar
                            </button>
                        </div>
                    )
                }
            />

            <Section className="py-10">
                {!period ? (
                    <Empty>Struktur pengurus belum tersedia.</Empty>
                ) : viewMode === 'diagram' ? (
                    <OrgFlowchart period={period} leadership={leadership} divisions={divisions} />
                ) : (
                    <div className="space-y-8">
                        {leadership.length > 0 && (
                            <div className="awo-brutal-box rounded-2xl bg-[var(--aw-surface)] p-6">
                                <h2
                                    className="border-b-2 pb-2 text-lg font-black tracking-tight text-[var(--aw-ink)] uppercase"
                                    style={{ borderColor: 'var(--aw-border)' }}
                                >
                                    Pimpinan
                                </h2>
                                <ul className="mt-3 grid gap-x-10 sm:grid-cols-2">
                                    {leadership.map((e, i) => (
                                        <li key={i}>
                                            <Person e={e} />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {divisions.length > 0 && (
                            <div className="grid gap-6 md:grid-cols-2">
                                {divisions.map((d) => (
                                    <div key={d.name} className="awo-brutal-box rounded-2xl bg-[var(--aw-surface)] p-6">
                                        <h2
                                            className="border-b-2 pb-2 text-base font-black tracking-tight text-[var(--aw-ink)] uppercase"
                                            style={{ borderColor: 'var(--aw-border)' }}
                                        >
                                            {d.name}
                                        </h2>
                                        <ul className="mt-2 divide-y" style={{ borderColor: 'var(--aw-surface-alt)' }}>
                                            {d.entries.map((e, i) => (
                                                <li key={i}>
                                                    <Person e={e} />
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </Section>
        </PublicLayout>
    );
}
