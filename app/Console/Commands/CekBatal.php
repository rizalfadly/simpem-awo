<?php

namespace App\Console\Commands;

use App\Models\Activity;
use App\Models\User;
use Illuminate\Console\Command;

class CekBatal extends Command
{
    protected $signature = 'persetujuan:batal';

    public function handle(): void
    {
        $this->table(['Kegiatan', 'status', 'cancel_status'], Activity::all()->map(fn ($a) => [$a->title, $a->status, $a->cancel_status ?? '-'])->all());
        $this->table(['Akun', 'activities.approve'], User::all()->map(fn ($u) => [$u->name, $u->can('activities.approve') ? 'bisa' : 'tidak'])->all());
    }
}