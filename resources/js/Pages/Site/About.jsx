import PublicLayout, { Section } from '@/Components/PublicLayout';

function Block({ title, index, text, accent = 'orange' }) {
    if (!text) return null;

    const badgeClass =
        accent === 'orange'
            ? 'border-[#FF5C00] bg-[#FF5C00] text-white'
            : 'border-[#111214] bg-[#111214] text-white';

    return (
        <article className="awo-brutal-box bg-white p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3 border-b border-[#CBD2DC] pb-3.5">
                <div className="flex items-center gap-3">
                    <span className={`inline-flex h-6 min-w-8 items-center justify-center px-1.5 font-mono text-[11px] font-black ${badgeClass}`}>
                        {index}
                    </span>
                    <h2 className="text-lg font-black tracking-tight text-[#111214] uppercase sm:text-xl">
                        {title}
                    </h2>
                </div>
                <span className="h-2 w-2 bg-[#FF5C00]" aria-hidden="true" />
            </div>
            <p className="mt-4 whitespace-pre-line font-mono text-xs leading-relaxed text-[#374151] sm:text-sm">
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
            {/* Header Banner Modular Grid Beraksen Safety Orange */}
            <section className="relative overflow-hidden border-b border-[#CBD2DC] bg-[#ECEEF2] text-[#111214]">
                <div className="awo-hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

                {site?.hero && (
                    <img
                        src={site.hero}
                        alt=""
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-multiply"
                    />
                )}

                <div className="relative mx-auto max-w-6xl border-x border-[#CBD2DC]">
                    <div className="relative px-4 py-12 sm:px-6 sm:py-16">
                        <span className="pointer-events-none absolute left-3 top-3 h-2 w-2 bg-[#FF5C00]" aria-hidden="true" />
                        <span className="pointer-events-none absolute right-3 top-3 h-2 w-2 bg-[#FF5C00]" aria-hidden="true" />

                        <div className="inline-flex items-center gap-2 border border-[#111214] bg-white px-3 py-1 font-mono text-[11px] font-black tracking-widest text-[#111214] uppercase">
                            <span className="h-2 w-2 bg-[#FF5C00]" />
                            <span>Profil Organisasi</span>
                        </div>

                        <h1 className="mt-4 max-w-4xl text-4xl font-black leading-[0.96] tracking-tighter text-[#111214] uppercase sm:text-6xl">
                            Tentang {siteName}
                        </h1>

                        <p className="mt-4 max-w-2xl font-mono text-xs font-bold leading-relaxed text-[#374151] sm:text-sm">
                            Mengenal lebih dekat arah gerak, nilai bersama, visi misi, serta perjalanan {siteName}.
                        </p>
                    </div>
                </div>
            </section>

            {/* Isi Profil Organisasi */}
            <Section className="py-10">
                {empty ? (
                    <div className="awo-brutal-box bg-white px-6 py-12 text-center">
                        <div className="mx-auto inline-flex items-center gap-2 border border-[#111214] bg-[#ECEEF2] px-3 py-1 font-mono text-[11px] font-black tracking-wider text-[#111214] uppercase">
                            <span className="h-1.5 w-1.5 bg-[#FF5C00]" />
                            <span>Segera Diperbarui</span>
                        </div>
                        <p className="mt-3 font-mono text-xs font-bold text-[#4B5563] sm:text-sm">
                            Profil organisasi sedang disiapkan.
                        </p>
                    </div>
                ) : (
                    <div className="max-w-4xl space-y-6">
                        <Block title="Profil" index="01" text={profile?.about} accent="orange" />
                        <Block title="Visi" index="02" text={profile?.vision} accent="orange" />
                        <Block title="Misi" index="03" text={profile?.mission} accent="dark" />
                        <Block title="Sejarah" index="04" text={profile?.history} accent="dark" />
                    </div>
                )}
            </Section>
        </PublicLayout>
    );
}