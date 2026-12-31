<?php

namespace App\Support;

class TugasPersetujuan
{
    public static function untuk($user): array
    {
        if (! $user) {
            return [];
        }

        $hasil = [];

        foreach (config('persetujuan', []) as $a) {
            if ((! empty($a['izin']) && ! $user->can($a['izin'])) || ! class_exists($a['model'])) {
                continue;
            }

            try {
                $query = $a['model']::query()->where($a['kolom'], $a['status']);

                if (! empty($a['milik'])) {
                    $query->where($a['milik'], $user->id);
                }

                foreach ($a['kecuali'] as $kolom) {
                    $query->where(fn ($q) => $q->whereNull($kolom)->orWhere($kolom, '!=', $user->id));
                }

                if ($jumlah = $query->count()) {
                    $hasil[] = ['label' => $a['label'], 'url' => $a['url'], 'jumlah' => $jumlah];
                }
            } catch (\Throwable $e) {
                report($e);
            }
        }

        return $hasil;
    }
}