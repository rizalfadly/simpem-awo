import { useForm } from '@inertiajs/react';
import { Button, Field, Input, Select, inputCls } from '@/Components/ui';
import { rupiah } from '@/lib/format';

/** Formulir pencatatan pembayaran satu tagihan. Hasilnya otomatis menjadi kas masuk di buku kas. */
export default function PayForm({ charge, methods, onDone }) {
    const today = new Date().toLocaleDateString('en-CA');
    const f = useForm({ amount: charge.outstanding, paid_on: today, method: 'cash', note: '', proof: null });

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                f.post(`/dues/charges/${charge.id}/payments`, { forceFormData: true, preserveScroll: true, onSuccess: onDone });
            }}
            noValidate
            className="mt-3 rounded-md border border-[#DDE2E9] bg-[#F7F8FA] p-4"
        >
            <p className="mb-3 text-xs text-[#5B6779]">
                Sisa tagihan {rupiah(charge.outstanding)}. Pembayaran dicatat sebagai <strong>kas masuk</strong> pada laporan bulan tanggal bayar.
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
                <Field label="Nominal (Rp)" htmlFor={`a${charge.id}`} error={f.errors.amount}>
                    <Input id={`a${charge.id}`} type="number" min="1" value={f.data.amount} onChange={(e) => f.setData('amount', e.target.value)} />
                </Field>
                <Field label="Tanggal bayar" htmlFor={`d${charge.id}`} error={f.errors.paid_on}>
                    <Input id={`d${charge.id}`} type="date" max={today} value={f.data.paid_on} onChange={(e) => f.setData('paid_on', e.target.value)} />
                </Field>
                <Field label="Cara bayar" htmlFor={`m${charge.id}`} error={f.errors.method}>
                    <Select id={`m${charge.id}`} value={f.data.method} onChange={(e) => f.setData('method', e.target.value)}>
                        {Object.entries(methods).map(([k, v]) => (
                            <option key={k} value={k}>
                                {v}
                            </option>
                        ))}
                    </Select>
                </Field>
                <div className="sm:col-span-2">
                    <Field label="Catatan (opsional)" htmlFor={`n${charge.id}`} error={f.errors.note}>
                        <Input id={`n${charge.id}`} value={f.data.note} onChange={(e) => f.setData('note', e.target.value)} />
                    </Field>
                </div>
                <Field label="Bukti transfer (opsional)" htmlFor={`p${charge.id}`} error={f.errors.proof}>
                    <input id={`p${charge.id}`} type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => f.setData('proof', e.target.files[0] ?? null)} className={inputCls} />
                </Field>
            </div>
            <div className="mt-3 flex gap-2">
                <Button type="submit" size="sm" disabled={f.processing}>
                    Simpan pembayaran
                </Button>
                <Button size="sm" variant="secondary" onClick={onDone}>
                    Batal
                </Button>
            </div>
        </form>
    );
}
