<?php

namespace App\Http\Controllers;

use App\Models\DueCharge;
use App\Models\DuePayment;
use App\Support\Audit;
use App\Support\DuesLedger;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/** Pembayaran, pembebasan, dan pembatalan pembayaran pada satu tagihan anggota. */
class DueChargeController extends Controller
{
    public function pay(Request $request, DueCharge $charge): RedirectResponse
    {
        $data = $request->validate([
            'amount'  => ['required', 'integer', 'min:1', 'max:1000000000'],
            'paid_on' => ['required', 'date', 'before_or_equal:today', 'after:2000-01-01'],
            'method'  => ['required', Rule::in(array_keys(DuePayment::METHODS))],
            'note'    => ['nullable', 'string', 'max:255'],
            'proof'   => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png', 'max:5120'],
        ], [
            'amount.required'         => 'Nominal wajib diisi.',
            'amount.integer'          => 'Nominal harus berupa angka bulat (rupiah).',
            'amount.min'              => 'Nominal minimal Rp 1.',
            'paid_on.before_or_equal' => 'Tanggal bayar tidak boleh di masa depan.',
            'proof.mimes'             => 'Bukti harus berformat PDF, JPG, atau PNG.',
            'proof.max'               => 'Ukuran bukti maksimal 5 MB.',
        ]);

        DuesLedger::record($charge, (int) $data['amount'], $data['paid_on'], $data['method'], $data['note'] ?? null, $request->file('proof'), $request->user());

        return back()->with('success', 'Pembayaran dicatat dan masuk ke buku kas sebagai kas masuk.');
    }

    /** Bebaskan sisa tagihan (mis. tidak mampu, izin). Tidak membuat transaksi kas. */
    public function waive(Request $request, DueCharge $charge): RedirectResponse
    {
        $data = $request->validate(['reason' => ['required', 'string', 'max:255']], ['reason.required' => 'Alasan pembebasan wajib diisi.']);

        if (! $charge->isOpen()) {
            return back()->with('error', 'Hanya tagihan yang belum lunas yang dapat dibebaskan.');
        }

        $charge->forceFill(['status' => 'waived', 'waived_reason' => $data['reason'], 'waived_by' => $request->user()->id])->save();
        Audit::record('updated', "Tagihan {$charge->billing->label} untuk {$charge->member->name} dibebaskan: {$data['reason']}", $charge->billing);

        return back()->with('success', 'Tagihan dibebaskan.');
    }

    public function void(DuePayment $payment): RedirectResponse
    {
        DuesLedger::void($payment);

        return back()->with('success', 'Pembayaran dibatalkan dan transaksi kasnya dihapus.');
    }
}
