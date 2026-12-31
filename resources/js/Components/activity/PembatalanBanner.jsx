import { router } from '@inertiajs/react';

export default function PembatalanBanner({ activity, canApprove }) {
    if (activity.cancel_status !== 'pending') return null;

    const putuskan = (approve) => {
        if (confirm(approve ? 'Setujui pembatalan kegiatan ini?' : 'Tolak pembatalan ini?')) {
            router.post(`/activities/${activity.id}/cancel-decision`, { approve });
        }
    };

    return (
        <div className="mb-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            <p className="font-semibold">Pembatalan menunggu persetujuan Ketua</p>
            <p>Alasan: {activity.cancelled_reason}</p>
            {canApprove && (
                <div className="mt-3 flex gap-2">
                    <button type="button" onClick={() => putuskan(true)} className="rounded-md bg-red-700 px-3 py-2 font-semibold text-white">Setujui pembatalan</button>
                    <button type="button" onClick={() => putuskan(false)} className="rounded-md border border-gray-400 bg-white px-3 py-2 font-semibold">Tolak</button>
                </div>
            )}
        </div>
    );
}