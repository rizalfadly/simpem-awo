<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Schema;

class CekPersetujuan extends Command
{
    protected $signature = 'persetujuan:cek';
    protected $description = 'Cek apakah config/persetujuan.php cocok dengan database';

    public function handle(): void
    {
        foreach (config('persetujuan', []) as $a) {
            $this->info($a['label']);

            if (! class_exists($a['model'])) {
                $this->error("  Model tidak ada: {$a['model']}");
                continue;
            }

            $tabel = (new $a['model'])->getTable();

            if (! Schema::hasColumn($tabel, $a['kolom'])) {
                $this->error("  Kolom {$a['kolom']} tidak ada. Kolom di {$tabel}: " . implode(', ', Schema::getColumnListing($tabel)));
                continue;
            }

            $nilai = $a['model']::query()->toBase()->distinct()->pluck($a['kolom'])->implode(', ');
            $this->line("  Status dicari: {$a['status']} | ada di database: " . ($nilai ?: '(belum ada data)'));
        }

        $this->line('Model yang tersedia: ' . collect(glob(app_path('Models/*.php')))->map(fn ($f) => basename($f, '.php'))->implode(', '));
    }
}
