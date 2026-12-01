<?php

namespace App\Models;

use App\Models\Concerns\Auditable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class DueType extends Model
{
    use Auditable;

    public const KINDS = [
        'monthly'     => 'Bulanan',
        'per_meeting' => 'Per pertemuan',
        'activity'    => 'Kegiatan',
    ];

    protected $guarded = ['id'];

    protected function casts(): array
    {
        return ['default_amount' => 'integer', 'is_active' => 'boolean'];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(FinanceCategory::class, 'finance_category_id');
    }

    public function billings(): HasMany
    {
        return $this->hasMany(DueBilling::class);
    }

    public function exemptions(): HasMany
    {
        return $this->hasMany(DueExemption::class);
    }

    public function kindLabel(): string
    {
        return self::KINDS[$this->kind] ?? $this->kind;
    }

    public function auditLabel(): string
    {
        return $this->name;
    }
}
