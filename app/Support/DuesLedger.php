<?php

namespace App\Support;

use App\Models\DueCharge;
use App\Models\DuePayment;
use App\Models\FinanceCategory;
use App\Models\FinanceReport;
use App\Models\FinanceTransaction;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

/**
 * Jembatan Iuran <-> Buku Kas. Setiap pembayaran iuran menjadi transaksi KAS MASUK yang ikut alur
 * laporan bulanan (review, persetujuan, penguncian). Karena itu pembayaran hanya bisa dicatat/dibatalkan
 * pada bulan yang laporannya masih terbuka.
 */
final class DuesLedger
{
    public static function record(DueCharge $charge, int $amount, string $paidOn, string $method, ?string $note, ?UploadedFile $proof, User $by): DuePayment
    {
        return DB::transaction(function () use ($charge, $amount, $paidOn, $method, $note, $proof, $by) {
            // Kunci baris tagihan agar dua pencatatan bersamaan tidak sama-sama lolos.
            $charge = DueCharge::query()->lockForUpdate()->with(['billing.type.category', 'member'])->findOrFail($charge->id);

            if ($charge->status === 'waived') {
                throw ValidationException::withMessages(['amount' => 'Tagihan ini sudah dibebaskan.']);
            }
            if ($amount > ($left = $charge->outstanding())) {
                throw ValidationException::withMessages(['amount' => $left === 0 ? 'Tagihan ini sudah lunas.' : 'Nominal melebihi sisa tagihan (Rp '.number_format($left, 0, ',', '.').').']);
            }

            $category = $charge->billing->type->category;
            if (! $category || $category->type !== 'income' || ! $category->is_active) {
                throw ValidationException::withMessages(['amount' => 'Kategori kas masuk untuk jenis iuran ini tidak valid. Periksa pengaturan jenis iuran.']);
            }

            $report = FinanceReport::forDate($paidOn);
            if (! $report->isEditable()) {
                throw ValidationException::withMessages(['paid_on' => "Laporan keuangan {$report->label()} sudah ditutup (status: {$report->statusLabel()}). Pilih tanggal di bulan yang masih terbuka."]);
            }

            $year = (int) date('Y', strtotime($paidOn));
            $file = [];
            if ($proof) {
                try {
                    $f = FinanceFiles::store($proof, "finance/proofs/{$year}");
                } catch (\Throwable) {
                    throw ValidationException::withMessages(['proof' => 'Bukti tidak dapat diproses. Pastikan gambar/PDF valid.']);
                }
                $file = ['proof_path' => $f['path'], 'proof_name' => $f['original_name'], 'proof_mime' => $f['mime']];
            }

            $tx = FinanceTransaction::create($file + [
                'reference'        => FinanceReference::next('income', $year),
                'report_id'        => $report->id,
                'type'             => 'income',
                'category_id'      => $category->id,
                'transaction_date' => $paidOn,
                'amount'           => $amount,
                'description'      => "Iuran {$charge->billing->label} - {$charge->member->name}",
                'counterparty'     => $charge->member->name,
                'activity_id'      => $charge->billing->activity_id,
                'recorded_by'      => $by->id,
            ]);

            $payment = DuePayment::create([
                'charge_id' => $charge->id, 'amount' => $amount, 'paid_on' => $paidOn, 'method' => $method,
                'note' => $note, 'finance_transaction_id' => $tx->id, 'recorded_by' => $by->id,
            ]);

            $charge->refreshFromPayments();

            return $payment;
        });
    }

    /** Batalkan pembayaran (koreksi salah catat). Hanya selama laporan bulan itu masih terbuka. */
    public static function void(DuePayment $payment): void
    {
        DB::transaction(function () use ($payment) {
            $tx = $payment->transaction;

            if ($tx && ! $tx->report->isEditable()) {
                throw ValidationException::withMessages([
                    'payment' => "Laporan {$tx->report->label()} sudah ditutup. Koreksi dicatat sebagai transaksi baru di bulan yang terbuka.",
                ]);
            }

            $charge = $payment->charge;
            $payment->delete();
            $tx?->delete();             // soft delete + tercatat di audit log buku kas
            $charge->refreshFromPayments();
        });
    }

    public static function isLedgerLinked(FinanceTransaction $tx): bool
    {
        return DuePayment::where('finance_transaction_id', $tx->id)->exists();
    }
}
