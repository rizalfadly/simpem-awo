<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DueExemption extends Model
{
    protected $guarded = ['id'];

    public function type(): BelongsTo
    {
        return $this->belongsTo(DueType::class, 'due_type_id');
    }

    public function member(): BelongsTo
    {
        return $this->belongsTo(Member::class)->withTrashed();
    }
}
