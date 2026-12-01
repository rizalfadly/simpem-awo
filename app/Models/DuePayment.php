<?php

namespace App\Models;

use App\Models\Concerns\Auditable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DuePayment extends Model
{
    use Auditable;

    public const METHODS = ['cash' => 'Tunai', 'transfer' => 'Transfer', 'other' => 'Lainnya'];

    protected $guarded = ['id'];

    protected function casts(): array
    {
        return ['amount' => 'integer', 'paid_on' => 'date'];
    }

    public function charge(): BelongsTo
    {
        return $this->belongsTo(DueCharge::class, 'charge_id');
    }

    public function transaction(): BelongsTo
    {
        return $this->belongsTo(FinanceTransaction::class, 'finance_transaction_id')->withTrashed();
    }

    public function recorder(): BelongsTo
    {
        return $this->belongsTo(User::class, 'recorded_by')->withTrashed();
    }

    public function auditLabel(): string
    {
        return 'Pembayaran iuran #'.($this->id ?? '?');
    }
}
