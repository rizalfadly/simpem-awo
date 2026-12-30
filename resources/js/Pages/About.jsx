import PublicLayout, { Section } from '@/Components/PublicLayout';
import PageHero from '@/Components/PageHero';

function Block({ title, index, text, accent = 'primary' }) {
    if (!text) return null;

    const badgeStyle =
        accent === 'primary'
            ? { backgroundColor: 'var(--aw-accent)', color: 'var(--aw-accent-ink)' }
            : { backgroundColor: 'var(--aw-accent-2)', color: 'var(--aw-accent-2-ink)' };

    return (
        <article className="awo-brutal-box rounded-2xl bg-[var(--aw-surface)] p-6 sm:p-7">
            <div
                className="flex items-center justify-between gap-3 border-b pb-3.5"
                style={{ borderColor: 'var(--aw-border)' }}
            >
                <div className="flex items-center gap-3">
                    <span
                        className="inline-flex h-7 min-w-9 items-center justify-center rounded-lg px-2 font-mono text-xs font-black tabular-nums"
                        style={badgeStyle}
                    >
                        {index}
                    </span>
                    <h2 className="text-lg font-black tracking-tight text-[var(--aw-ink)] uppercase sm:text-xl">
                        {title}
                    </h2>
                </div>
                <span className="h-2.5 w-2.5 rounded-sm bg-[var(--aw-accent)]" aria-hidden="true" />
            </div>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[var(--aw-muted)] sm:text-[15px]">
                {text}
            </p>
        </article>
    );
}

export default function About({ profile, site }) {
    const empty = !profile?.about && !profile?.vision && !profile?.mission && !profile?.history;
    const siteName = site?.name || 'Arek Wetan Organizer';

    return (
        <PublicLayout title="Tentang">
            <PageHero
                eyebrow="Profil Organisasi"
                title={`Tentang ${siteName}`}
                description={`Mengenal lebih dekat arah gerak, nilai bersama, visi misi, serta perjalanan ${siteName}.`}
            />

            <Section className="py-10">
                {empty ? (
                    <div className="awo-brutal-box rounded-2xl bg-[var(--aw-surface)] px-6 py-12 text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-[var(--aw-accent-2)] px-3.5 py-1 font-mono text-[11px] font-black tracking-wider text-[var(--aw-accent-2-ink)] uppercase">
                            Segera Diperbarui
                        </span>
                        <p className="mt-3 text-sm font-semibold text-[var(--aw-muted)]">
                            Profil organisasi sedang disiapkan.
                        </p>
                    </div>
                ) : (
                    <div className="grid max-w-5xl gap-5 md:grid-cols-2">
                        <div className="md:col-span-2">
                            <Block title="Profil" index="01" text={profile?.about} accent="primary" />
                        </div>
                        <Block title="Visi" index="02" text={profile?.vision} accent="primary" />
                        <Block title="Misi" index="03" text={profile?.mission} accent="secondary" />
                        <div className="md:col-span-2">
                            <Block title="Sejarah" index="04" text={profile?.history} accent="secondary" />
                        </div>
                    </div>
                )}
            </Section>
        </PublicLayout>
    );
}
