import { Link } from '@inertiajs/react';

export default function PageHero({
    eyebrow,
    title,
    description,
    backHref,
    backLabel,
    aside,
    children,
}) {
    return (
        <section
            className="relative border-b transition-colors duration-200"
            style={{ borderColor: 'var(--aw-border)' }}
        >
            <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
                {backHref && (
                    <Link
                        href={backHref}
                        className="awo-brutal-btn mb-5 inline-flex items-center gap-1.5 rounded-full bg-[var(--aw-surface)] px-3.5 py-1.5 font-mono text-[11px] font-black tracking-wider text-[var(--aw-ink)] uppercase hover:text-[var(--aw-accent)]"
                    >
                        <span aria-hidden="true">←</span>
                        <span>{backLabel || 'Kembali'}</span>
                    </Link>
                )}

                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="min-w-0 max-w-3xl">
                        {eyebrow && (
                            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--aw-border)] bg-[var(--aw-surface-alt)] px-3.5 py-1 font-mono text-[11px] font-black tracking-wider text-[var(--aw-ink)] uppercase">
                                <span
                                    className="h-2 w-2 shrink-0 rounded-full bg-[var(--aw-accent)]"
                                    aria-hidden="true"
                                />
                                <span>{eyebrow}</span>
                            </div>
                        )}

                        <h1 className="mt-4 text-3xl font-black leading-[0.98] tracking-tight text-[var(--aw-ink)] uppercase sm:text-5xl lg:text-[3.5rem]">
                            {title}
                        </h1>

                        {description && (
                            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[var(--aw-muted)] sm:text-base">
                                {description}
                            </p>
                        )}
                    </div>

                    {aside && <div className="shrink-0">{aside}</div>}
                </div>

                {children && <div className="mt-6">{children}</div>}
            </div>
        </section>
    );
}
