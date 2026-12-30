import { useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import PublicLayout, { Section } from '@/Components/PublicLayout';
import PageHero from '@/Components/PageHero';
import { Field } from '@/Components/ui';

const QUICK_PROMPTS = [
    'Kolaborasi event & kreatif',
    'Kemitraan & lapak UMKM',
    'Undangan / koordinasi kegiatan',
    'Sapa & diskusi santai',
];

const fieldCls =
    'w-full rounded-xl border border-[var(--aw-border)] bg-[var(--aw-surface-alt)] px-3.5 py-2.5 text-sm font-medium text-[var(--aw-ink)] placeholder:text-[var(--aw-muted)] focus:border-[var(--aw-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--aw-accent)]/25';

export default function Contact({ site }) {
    const { site: sharedSite } = usePage().props;
    const activeSite = site || sharedSite || {};
    const siteName = activeSite?.name || 'Arek Wetan Organizer';

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        website: '',
    });

    const [sentNotice, setSentNotice] = useState(false);
    const [copiedKey, setCopiedKey] = useState(null);

    const copyText = (key, rawText) => {
        if (!rawText || typeof navigator === 'undefined' || !navigator.clipboard) return;
        navigator.clipboard.writeText(String(rawText)).then(() => {
            setCopiedKey(key);
            window.setTimeout(() => setCopiedKey(null), 1800);
        });
    };

    const info = [
        {
            key: 'address',
            label: 'Alamat',
            copyValue: activeSite?.address,
            value: activeSite?.address,
        },
        {
            key: 'email',
            label: 'Email',
            copyValue: activeSite?.email,
            value: activeSite?.email && (
                <a href={`mailto:${activeSite.email}`} className="font-bold text-[var(--aw-accent)] hover:underline">
                    {activeSite.email}
                </a>
            ),
        },
        {
            key: 'phone',
            label: 'Telepon',
            copyValue: activeSite?.phone,
            value: activeSite?.phone && <span className="tabular-nums">{activeSite.phone}</span>,
        },
        {
            key: 'whatsapp',
            label: 'WhatsApp',
            copyValue: activeSite?.whatsapp || activeSite?.whatsapp_url,
            value: activeSite?.whatsapp_url && (
                <a
                    href={activeSite.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[var(--aw-accent)] hover:underline"
                >
                    {activeSite.whatsapp || 'Chat WhatsApp'}
                </a>
            ),
        },
        {
            key: 'hours',
            label: 'Jam layanan',
            copyValue: null,
            value: activeSite?.hours,
        },
        {
            key: 'maps',
            label: 'Peta',
            copyValue: null,
            value: activeSite?.maps_url && (
                <a
                    href={activeSite.maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[var(--aw-accent)] hover:underline"
                >
                    <span>Buka di peta</span>
                    <span aria-hidden="true">↗</span>
                </a>
            ),
        },
    ].filter((item) => item.value);

    return (
        <PublicLayout title="Kontak">
            <PageHero
                eyebrow="Jalur Komunikasi"
                title="Kontak"
                description={`Ada rencana kolaborasi event, kemitraan UMKM, atau pertanyaan seputar kegiatan ${siteName}? Hubungi kanal resmi kami atau kirim pesan langsung.`}
                aside={
                    (activeSite?.whatsapp_url || activeSite?.email) && (
                        <div className="flex flex-wrap gap-2.5">
                            {activeSite?.whatsapp_url && (
                                <a
                                    href={activeSite.whatsapp_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="awo-brutal-btn inline-flex items-center gap-2 rounded-full bg-[var(--aw-accent)] px-5 py-2.5 text-xs font-black tracking-wider text-[var(--aw-accent-ink)] uppercase"
                                >
                                    <span>Chat WhatsApp</span>
                                    <span aria-hidden="true">↗</span>
                                </a>
                            )}
                            {activeSite?.email && (
                                <a
                                    href={`mailto:${activeSite.email}`}
                                    className="awo-brutal-btn inline-flex items-center gap-2 rounded-full bg-[var(--aw-surface)] px-5 py-2.5 text-xs font-black tracking-wider text-[var(--aw-ink)] uppercase"
                                >
                                    <span>Kirim Email</span>
                                </a>
                            )}
                        </div>
                    )
                }
            />

            <Section className="py-10">
                <div className="grid gap-8 lg:grid-cols-12">
                    {/* Kolom Kiri: Kanal Informasi */}
                    <div className="space-y-4 lg:col-span-5">
                        <div
                            className="flex items-center justify-between gap-2 border-b pb-2.5"
                            style={{ borderColor: 'var(--aw-border)' }}
                        >
                            <div className="flex items-center gap-2.5">
                                <span className="h-3 w-3 rounded-sm bg-[var(--aw-accent)]" aria-hidden="true" />
                                <h2 className="text-base font-black tracking-tight text-[var(--aw-ink)] uppercase sm:text-lg">
                                    Kanal Resmi
                                </h2>
                            </div>
                            <span className="rounded-full bg-[var(--aw-surface-alt)] px-2.5 py-0.5 font-mono text-[10px] font-black text-[var(--aw-muted)] uppercase">
                                {info.length} Kanal
                            </span>
                        </div>

                        {info.length === 0 ? (
                            <div className="awo-brutal-box rounded-2xl bg-[var(--aw-surface)] p-5 text-sm font-semibold text-[var(--aw-muted)]">
                                Informasi kontak sedang disiapkan. Silakan kirim pesan lewat formulir.
                            </div>
                        ) : (
                            <dl className="space-y-3">
                                {info.map((item) => (
                                    <div
                                        key={item.key}
                                        className="awo-brutal-box flex items-start justify-between gap-3 rounded-2xl bg-[var(--aw-surface)] p-4 transition hover:border-[var(--aw-accent)]"
                                    >
                                        <div className="min-w-0">
                                            <dt className="font-mono text-[10px] font-black tracking-widest text-[var(--aw-muted)] uppercase">
                                                {item.label}
                                            </dt>
                                            <dd className="mt-1 text-sm font-bold text-[var(--aw-ink)]">
                                                {item.value}
                                            </dd>
                                        </div>

                                        {item.copyValue && (
                                            <button
                                                type="button"
                                                onClick={() => copyText(item.key, item.copyValue)}
                                                className="awo-brutal-btn shrink-0 cursor-pointer rounded-full bg-[var(--aw-surface-alt)] px-3 py-1 font-mono text-[10px] font-black tracking-wider text-[var(--aw-ink)] uppercase hover:bg-[var(--aw-accent-2)] hover:text-[var(--aw-accent-2-ink)]"
                                            >
                                                {copiedKey === item.key ? 'Tersalin' : 'Salin'}
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </dl>
                        )}
                    </div>

                    {/* Kolom Kanan: Formulir Pesan */}
                    <div className="lg:col-span-7">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                setSentNotice(false);
                                post('/kontak', {
                                    preserveScroll: true,
                                    onSuccess: () => {
                                        reset();
                                        setSentNotice(true);
                                    },
                                });
                            }}
                            noValidate
                            className="awo-brutal-box space-y-4 rounded-2xl bg-[var(--aw-surface)] p-6 sm:p-7"
                        >
                            <div
                                className="flex items-center justify-between gap-3 border-b pb-4"
                                style={{ borderColor: 'var(--aw-border)' }}
                            >
                                <div className="flex items-center gap-2.5">
                                    <span className="h-3 w-3 rounded-sm bg-[var(--aw-accent)]" aria-hidden="true" />
                                    <div>
                                        <h2 className="text-base font-black tracking-tight text-[var(--aw-ink)] uppercase sm:text-lg">
                                            Kirim Pesan
                                        </h2>
                                        <p className="text-xs text-[var(--aw-muted)]">
                                            Pesan akan diteruskan langsung ke tim pengurus.
                                        </p>
                                    </div>
                                </div>
                                <span className="hidden rounded-full bg-[var(--aw-accent-2)] px-3 py-1 font-mono text-[10px] font-black tracking-widest text-[var(--aw-accent-2-ink)] uppercase sm:inline-block">
                                    Direct Form
                                </span>
                            </div>

                            {sentNotice && (
                                <div
                                    role="status"
                                    className="rounded-xl border border-[var(--aw-border)] bg-[var(--aw-accent-2)] px-4 py-3 text-xs font-black text-[var(--aw-accent-2-ink)]"
                                >
                                    Pesan berhasil dikirim. Terima kasih sudah menghubungi kami!
                                </div>
                            )}

                            {/* Quick Topic Chips */}
                            <div className="space-y-2">
                                <span className="block font-mono text-[10px] font-black tracking-widest text-[var(--aw-muted)] uppercase">
                                    Pilih Topik Cepat (Opsional):
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                    {QUICK_PROMPTS.map((topic) => {
                                        const activeTopic = data.subject === topic;
                                        return (
                                            <button
                                                key={topic}
                                                type="button"
                                                onClick={() => setData('subject', activeTopic ? '' : topic)}
                                                className="cursor-pointer rounded-full border px-3 py-1 text-xs font-bold transition"
                                                style={
                                                    activeTopic
                                                        ? {
                                                              backgroundColor: 'var(--aw-accent)',
                                                              color: 'var(--aw-accent-ink)',
                                                              borderColor: 'var(--aw-accent)',
                                                          }
                                                        : {
                                                              backgroundColor: 'var(--aw-surface-alt)',
                                                              color: 'var(--aw-ink)',
                                                              borderColor: 'var(--aw-border)',
                                                          }
                                                }
                                            >
                                                {topic}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <Field label="Nama" htmlFor="name" error={errors.name}>
                                <input
                                    id="name"
                                    value={data.name}
                                    onChange={(e) => {
                                        setSentNotice(false);
                                        setData('name', e.target.value);
                                    }}
                                    autoComplete="name"
                                    placeholder="Nama lengkap kamu"
                                    className={fieldCls}
                                />
                            </Field>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <Field label="Email" htmlFor="email" error={errors.email}>
                                    <input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => {
                                            setSentNotice(false);
                                            setData('email', e.target.value);
                                        }}
                                        autoComplete="email"
                                        placeholder="nama@email.com"
                                        className={fieldCls}
                                    />
                                </Field>
                                <Field label="Telepon / WhatsApp" htmlFor="phone" error={errors.phone}>
                                    <input
                                        id="phone"
                                        inputMode="tel"
                                        value={data.phone}
                                        onChange={(e) => {
                                            setSentNotice(false);
                                            setData('phone', e.target.value);
                                        }}
                                        autoComplete="tel"
                                        placeholder="08xxxxxxxxxx"
                                        className={fieldCls}
                                    />
                                </Field>
                            </div>

                            <p className="-mt-1 text-xs text-[var(--aw-muted)]">
                                Isi salah satu (Email atau WhatsApp) agar kami bisa membalas.
                            </p>

                            <Field label="Subjek (opsional)" htmlFor="subject" error={errors.subject}>
                                <input
                                    id="subject"
                                    value={data.subject}
                                    onChange={(e) => setData('subject', e.target.value)}
                                    placeholder="Contoh: Kerja sama acara / Kemitraan UMKM"
                                    className={fieldCls}
                                />
                            </Field>

                            <Field label="Pesan" htmlFor="message" error={errors.message}>
                                <textarea
                                    id="message"
                                    rows={5}
                                    value={data.message}
                                    onChange={(e) => {
                                        setSentNotice(false);
                                        setData('message', e.target.value);
                                    }}
                                    placeholder="Tuliskan detail pesan atau kebutuhanmu..."
                                    className={fieldCls}
                                />
                            </Field>

                            {/* Perangkap bot: disembunyikan dari pengguna dan pembaca layar. Bila terisi, pesan dibuang. */}
                            <div className="hidden" aria-hidden="true">
                                <label htmlFor="website">Jangan isi kolom ini</label>
                                <input
                                    id="website"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={data.website}
                                    onChange={(e) => setData('website', e.target.value)}
                                />
                            </div>

                            <div className="pt-1">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="awo-brutal-btn cursor-pointer rounded-full bg-[var(--aw-accent)] px-6 py-3 text-xs font-black tracking-wider text-[var(--aw-accent-ink)] uppercase disabled:opacity-60"
                                >
                                    {processing ? 'Mengirim...' : 'Kirim Pesan →'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </Section>
        </PublicLayout>
    );
}
