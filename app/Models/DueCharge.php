<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/** Tagihan satu anggota. Status diturunkan dari jumlah terbayar; 'waived' = dibebaskan pengurus. */
class DueCharge extends Model
{
    public const STATUSES = ['unpaid' => 'Belum bayar', 'partial' => 'Dicicil', 'paid' => 'Lunas', 'waived' => 'Dibebaskan'];

    protected $guarded = ['id'];

    protected function casts(): array
    {
        return ['amount' => 'integer', 'paid_amount' => 'integer'];
    }

    public function billing(): BelongsTo
    {
        return $this->belongsTo(DueBilling::class, 'billing_id');
    }

    public function member(): BelongsTo
    {
        return $this->belongsTo(Member::class)->withTrashed();
    }

    public function payments(): HasMany
    {
        return $this->hasMany(DuePayment::class, 'charge_id');
    }

    /** Sisa yang harus dibayar. Dibebaskan = 0. */
    public function outstanding(): int
    {
        return $this->status === 'waived' ? 0 : max(0, $this->amount - $this->paid_amount);
    }

    public function isOpen(): bool
    {
        return in_array($this->status, ['unpaid', 'partial'], true);
    }

    public function isOverdue(): bool
    {
        return $this->isOpen() && $this->billing->due_date->lt(today());
    }

    /** Hitung ulang jumlah terbayar dan status dari daftar pembayaran. */
    public function refreshFromPayments(): void
    {
        $paid = (int) $this->payments()->sum('amount');

        $this->forceFill([
            'paid_amount' => $paid,
            'status'      => $this->status === 'waived' ? 'waived' : ($paid >= $this->amount ? 'paid' : ($paid > 0 ? 'partial' : 'unpaid')),
        ])->save();
    }
}
