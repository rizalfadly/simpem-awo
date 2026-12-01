<?php

namespace App\Models;

use App\Models\Concerns\Auditable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class DueBilling extends Model
{
    use Auditable;

    protected $guarded = ['id'];

    protected function casts(): array
    {
        return ['period_month' => 'date', 'occasion_date' => 'date', 'due_date' => 'date', 'amount' => 'integer'];
    }

    public function type(): BelongsTo
    {
        return $this->belongsTo(DueType::class, 'due_type_id');
    }

    public function activity(): BelongsTo
    {
        return $this->belongsTo(Activity::class)->withTrashed();
    }

    public function charges(): HasMany
    {
        return $this->hasMany(DueCharge::class, 'billing_id');
    }

    public function isPastDue(): bool
    {
        return $this->due_date->lt(today());
    }

    public function auditLabel(): string
    {
        return $this->label;
    }
}
