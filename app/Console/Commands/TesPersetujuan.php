<?php

namespace App\Console\Commands;

use App\Models\User;
use App\Support\TugasPersetujuan;
use Illuminate\Console\Command;

class TesPersetujuan extends Command
{
    protected $signature = 'persetujuan:tes';
    protected $description = 'Tampilkan notifikasi persetujuan tiap akun';

    public function handle(): void
    {
        $baris = User::all()->map(function ($user) {
            $tugas = TugasPersetujuan::untuk($user);

            return [
                $user->name,
                array_sum(array_column($tugas, 'jumlah')),
                implode("\n", array_map(fn ($t) => "{$t['label']} ({$t['jumlah']})", $tugas)) ?: '-',
            ];
        });

        $this->table(['Akun', 'Jumlah', 'Rincian'], $baris->all());
    }
}