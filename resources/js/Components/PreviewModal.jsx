import { useEffect, useRef, useState } from 'react';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';
import workerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url';

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export default function PreviewModal({ doc, onClose }) {
    const pages = useRef(null);
    const [image, setImage] = useState(null);
    const [status, setStatus] = useState('Memuat...');

    useEffect(() => {
        let cancelled = false;

        (async () => {
            const res = await fetch(`/dokumen/${doc.id}/lihat`, { headers: { Accept: 'application/json' } });
            if (!res.ok) throw new Error();
            const { mime, data } = await res.json();

            if (mime !== 'application/pdf') {
                if (!cancelled) {
                    setImage(`data:${mime};base64,${data}`);
                    setStatus('');
                }
                return;
            }

            const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
            const pdf = await pdfjs.getDocument({ data: bytes }).promise;

            for (let i = 1; i <= pdf.numPages && !cancelled; i++) {
                const page = await pdf.getPage(i);
                const viewport = page.getViewport({ scale: 1.5 });
                const canvas = document.createElement('canvas');
                canvas.width = viewport.width;
                canvas.height = viewport.height;
                canvas.className = 'mb-3 h-auto w-full bg-white';
                await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
                if (!cancelled) {
                    pages.current.appendChild(canvas);
                    setStatus('');
                }
            }
        })().catch(() => !cancelled && setStatus('Dokumen gagal dimuat.'));

        return () => {
            cancelled = true;
            if (pages.current) pages.current.innerHTML = '';
        };
    }, [doc.id]);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3" onClick={onClose}>
            <div className="flex h-full w-full max-w-3xl flex-col bg-[#ECEEF2]" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between gap-3 border-b border-[#CBD2DC] bg-white px-4 py-3">
                    <p className="truncate text-sm font-black text-[#111214]">{doc.title}</p>
                    <button type="button" onClick={onClose} className="font-mono text-xs font-black uppercase">
                        Tutup ✕
                    </button>
                </div>
                <div className="flex-1 overflow-auto p-3">
                    {status && <p className="text-center font-mono text-xs">{status}</p>}
                    {image && <img src={image} alt={doc.title} className="mx-auto max-w-full" />}
                    <div ref={pages} />
                </div>
            </div>
        </div>
    );
}