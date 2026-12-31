import { useEffect, useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';

const BellIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" aria-hidden="true" {...props}>
        <path d="M10.268 21a2 2 0 0 0 3.464 0m-10.47-5.674A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
    </svg>
);

export default function Lonceng() {
    const tugas = usePage().props.tugasPersetujuan ?? [];
    const [buka, setBuka] = useState(false);
    const total = tugas.reduce((n, t) => n + t.jumlah, 0);

    useEffect(() => {
        const id = setInterval(() => router.reload({ only: ['tugasPersetujuan'] }), 30000);
        return () => clearInterval(id);
    }, []);

    return (
        <div className="relative">
            <style>{`
                @keyframes lonceng-getar {
                    0%, 60%, 100% { transform: rotate(0); }
                    10%, 30%, 50% { transform: rotate(15deg); }
                    20%, 40% { transform: rotate(-15deg); }
                }
                .lonceng-getar { transform-origin: top center; animation: lonceng-getar 1.5s ease-in-out infinite; }
                @media (prefers-reduced-motion: reduce) { .lonceng-getar { animation: none; } }
            `}</style>

            <button type="button" onClick={() => setBuka(!buka)} aria-label={`${total} persetujuan menunggu`}
                className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#3dd3d8] bg-white text-[#20232a] shadow">
                <BellIcon className={total > 0 ? 'lonceng-getar' : ''} />
                {total > 0 && (
                    <span className="absolute -right-1 -top-1 rounded-full bg-red-600 px-1.5 text-xs text-white">{total}</span>
                )}
            </button>

            {buka && (
                <div className="absolute right-0 z-50 mt-2 w-72 rounded border bg-white text-sm text-gray-800 shadow-lg">
                    {total === 0 && <p className="p-3">Tidak ada persetujuan yang menunggu.</p>}
                    {tugas.map((t) => (
                        <Link key={t.label} href={t.url} onClick={() => setBuka(false)} className="block border-b p-3 hover:bg-gray-100">
                            {t.label} <strong>({t.jumlah})</strong>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}