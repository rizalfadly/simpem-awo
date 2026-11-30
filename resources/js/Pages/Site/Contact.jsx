import { useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import PublicLayout, { Section } from '@/Components/PublicLayout';
import { Button, Card, Field, Input, inputCls } from '@/Components/ui';

const QUICK_PROMPTS = [
    'Kolaborasi event & kreatif',
    'Kemitraan & lapak UMKM',
    'Undangan / koordinasi kegiatan',
    'Sapa & diskusi santai',
];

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
                <a href={`mailto:${activeSite.email}`} className="font-bold text-[#D9480F] hover:underline">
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
                    className="font-bold text-[#D9480F] hover:underline"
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
                    className="inline-flex items-center gap-1 font-bold text-[#D9480F] hover:underline"
                >
                    <span>Buka di peta</span>
                    <span aria-hidden="true">↗</span>
                </a>
            ),
        },
    ].filter((item) => item.value);

    return (
        <PublicLayout title="Kontak">
            {/* Header Banner Modular Grid Beraksen Safety Orange */}
            <section className="relative overflow-hidden border-b border-[#CBD2DC] bg-[#ECEEF2] text-[#111214]">
                <div className="awo-hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

                {activeSite?.hero && (
                    <img
                        src={activeSite.hero}
                        alt=""
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-multiply"
                    />
                )}

                <div className="relative mx-auto max-w-6xl border-x border-[#CBD2DC]">
                    <div className="relative flex flex-wrap items-end justify-between gap-6 px-4 py-12 sm:px-6 sm:py-16">
                        <span className="pointer-events-none absolute left-3 top-3 h-2 w-2 bg-[#FF5C00]" aria-hidden="true" />
                        <span className="pointer-events-none absolute right-3 top-3 h-2 w-2 bg-[#FF5C00]" aria-hidden="true" />

                        <div>
                            <div className="inline-flex items-center gap-2 border border-[#111214] bg-white px-3 py-1 font-mono text-[11px] font-black tracking-widest text-[#111214] uppercase">
                                <span className="h-2 w-2 bg-[#FF5C00]" />
                                <span>Jalur Komunikasi</span>
                            </div>

                            <h1 className="mt-4 text-4xl font-black leading-[0.96] tracking-tighter text-[#111214] uppercase sm:text-6xl">
                                Kontak
                            </h1>

                            <p className="mt-3 max-w-2xl font-mono text-xs font-bold leading-relaxed text-[#374151] sm:text-sm">
                                Ada rencana kolaborasi event, kemitraan UMKM, atau pertanyaan seputar kegiatan {siteName}? Hubungi kanal resmi kami atau kirim pesan langsung.
                            </p>
                        </div>

                        {(activeSite?.whatsapp_url || activeSite?.email) && (
                            <div className="flex flex-wrap gap-2.5">
                                {activeSite?.whatsapp_url && (
                                    <a
                                        href={activeSite.whatsapp_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="awo-brutal-btn inline-flex items-center gap-2 bg-[#FF5C00] px-4 py-2.5 font-mono text-xs font-black tracking-wider text-white uppercase hover:bg-[#E04F00]"
                                    >
                                        <span>Chat WhatsApp</span>
                                        <span aria-hidden="true">↗</span>
                                    </a>
                                )}
                                {activeSite?.email && (
                                    <a
                                        href={`mailto:${activeSite.email}`}
                                        className="awo-brutal-btn inline-flex items-center gap-2 bg-white px-4 py-2.5 font-mono text-xs font-black tracking-wider text-[#111214] uppercase hover:bg-[#F9FAFB]"
                                    >
                                        <span>Kirim Email</span>
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Informasi Kontak & Formulir Pesan */}
            <Section className="py-10">
                <div className="grid gap-8 lg:grid-cols-12">
                    {/* Kolom Kiri: Kanal Informasi */}
                    <div className="space-y-4 lg:col-span-5">
                        <div className="flex items-center justify-between gap-2 border-b border-[#CBD2DC] pb-2.5">
                            <div className="flex items-center gap-2.5">
                                <span className="h-3.5 w-3.5 bg-[#FF5C00]" aria-hidden="true" />
                                <h2 className="font-mono text-base font-black tracking-tight text-[#FF5C00] uppercase sm:text-lg">
                                    Kanal Resmi
                                </h2>
                            </div>
                            <span className="font-mono text-[10px] font-bold text-[#4B5563] uppercase">
                                [{info.length} KANAL]
                            </span>
                        </div>

                        {info.length === 0 ? (
                            <div className="awo-brutal-box bg-white p-5 font-mono text-xs font-bold text-[#4B5563]">
                                Informasi kontak sedang disiapkan. Silakan kirim pesan lewat formulir.
                            </div>
                        ) : (
                            <dl className="space-y-3">
                                {info.map((item) => (
                                    <div
                                        key={item.key}
                                        className="group flex items-start justify-between gap-3 border border-[#CBD2DC] bg-white p-4 transition hover:border-[#FF5C00]"
                                    >
                                        <div className="min-w-0">
                                            <dt className="font-mono text-[10px] font-black tracking-widest text-[#6B7280] uppercase">
                                                {item.label}
                                            </dt>
                                            <dd className="mt-1 font-mono text-xs font-bold text-[#111214] sm:text-sm">
                                                {item.value}
                                            </dd>
                                        </div>

                                        {item.copyValue && (
                                            <button
                                                type="button"
                                                onClick={() => copyText(item.key, item.copyValue)}
                                                className="shrink-0 border border-[#CBD2DC] bg-[#F9FAFB] px-2.5 py-1 font-mono text-[10px] font-black tracking-wider text-[#111214] uppercase transition hover:border-[#FF5C00] hover:bg-[#FF5C00] hover:text-white"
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
                        >
                            <Card className="awo-brutal-box space-y-4 bg-white p-6 sm:p-7">
                                <div className="flex items-center justify-between gap-3 border-b border-[#CBD2DC] pb-4">
                                    <div className="flex items-center gap-2.5">
                                        <span className="h-3.5 w-3.5 bg-[#FF5C00]" aria-hidden="true" />
                                        <div>
                                            <h2 className="font-mono text-base font-black tracking-tight text-[#FF5C00] uppercase sm:text-lg">
                                                Kirim Pesan
                                            </h2>
                                            <p className="font-mono text-xs text-[#4B5563]">
                                                Pesan akan diteruskan langsung ke tim pengurus.
                                            </p>
                                        </div>
                                    </div>
                                    <span className="hidden border border-[#111214] bg-[#ECEEF2] px-2.5 py-1 font-mono text-[10px] font-black tracking-widest text-[#111214] uppercase sm:inline-block">
                                        Direct Form
                                    </span>
                                </div>

                                {sentNotice && (
                                    <div
                                        role="status"
                                        className="flex items-center gap-2.5 border-2 border-[#111214] bg-[#FF5C00] px-4 py-3 font-mono text-xs font-black text-white"
                                    >
                                        <span className="h-2 w-2 bg-white" />
                                        <span>Pesan berhasil dikirim. Terima kasih sudah menghubungi kami!</span>
                                    </div>
                                )}

                                {/* Quick Topic Chips */}
                                <div className="space-y-1.5">
                                    <span className="block font-mono text-[10px] font-black tracking-widest text-[#4B5563] uppercase">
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
                                                    className={
                                                        activeTopic
                                                            ? 'border border-[#111214] bg-[#FF5C00] px-2.5 py-1 font-mono text-[11px] font-black text-white'
                                                            : 'border border-[#CBD2DC] bg-[#F9FAFB] px-2.5 py-1 font-mono text-[11px] font-bold text-[#374151] hover:border-[#FF5C00] hover:text-[#FF5C00]'
                                                    }
                                                >
                                                    {topic}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                <Field label="Nama" htmlFor="name" error={errors.name}>
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={(e) => {
                                            setSentNotice(false);
                                            setData('name', e.target.value);
                                        }}
                                        autoComplete="name"
                                        placeholder="Nama lengkap kamu"
                                    />
                                </Field>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <Field label="Email" htmlFor="email" error={errors.email}>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => {
                                                setSentNotice(false);
                                                setData('email', e.target.value);
                                            }}
                                            autoComplete="email"
                                            placeholder="nama@email.com"
                                        />
                                    </Field>
                                    <Field label="Telepon / WhatsApp" htmlFor="phone" error={errors.phone}>
                                        <Input
                                            id="phone"
                                            inputMode="tel"
                                            value={data.phone}
                                            onChange={(e) => {
                                                setSentNotice(false);
                                                setData('phone', e.target.value);
                                            }}
                                            autoComplete="tel"
                                            placeholder="08xxxxxxxxxx"
                                        />
                                    </Field>
                                </div>

                                <p className="-mt-1 font-mono text-[11px] text-[#4B5563]">
                                    Isi salah satu agar kami bisa membalas.
                                </p>

                                <Field label="Subjek (opsional)" htmlFor="subject" error={errors.subject}>
                                    <Input
                                        id="subject"
                                        value={data.subject}
                                        onChange={(e) => setData('subject', e.target.value)}
                                        placeholder="Contoh: Kerja sama acara / Kemitraan UMKM"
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
                                        className={inputCls}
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
                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="awo-brutal-btn bg-[#FF5C00] font-mono text-xs font-black tracking-wider text-white uppercase hover:bg-[#E04F00]"
                                    >
                                        {processing ? 'Mengirim...' : 'Kirim Pesan →'}
                                    </Button>
                                </div>
                            </Card>
                        </form>
                    </div>
                </div>
            </Section>
        </PublicLayout>
    );
}