<?php

namespace App\Support;

class TugasPersetujuan
{
    /** Daftar persetujuan yang sedang menunggu user ini. */
    public static function untuk($user): array
    {
        if (! $user) {
            return [];
        }

        $hasil = [];

        foreach (config('persetujuan', []) as $a) {
            if (! $user->can($a['izin']) || ! class_exists($a['model'])) {
                continue;
            }

            try {
                $query = $a['model']::query()->where($a['kolom'], $a['status']);

                foreach ($a['kecuali'] as $kolom) {
                    $query->where(fn ($q) => $q->whereNull($kolom)->orWhere($kolom, '!=', $user->id));
                }

                if ($jumlah = $query->count()) {
                    $hasil[] = ['label' => $a['label'], 'url' => $a['url'], 'jumlah' => $jumlah];
                }
            } catch (\Throwable $e) {
                report($e); // konfigurasi salah tidak boleh membuat halaman error
            }
        }

        return $hasil;
    }
}
