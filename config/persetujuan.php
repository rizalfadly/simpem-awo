<?php

// 'kecuali' = kolom berisi ID user yang tidak boleh memproses (pemisahan tugas)
// 'milik'   = hanya tampil untuk user yang ID-nya ada di kolom itu
$alur = fn ($label, $izin, $model, $status, $url, $kecuali = [], $kolom = 'status', $milik = null) =>
    compact('label', 'izin', 'model', 'status', 'url', 'kecuali', 'kolom', 'milik');

return [
    $alur('Proposal kegiatan menunggu persetujuan', 'activities.approve', 'App\\Models\\Activity', 'proposed', '/activities'),
    $alur('Pembatalan kegiatan menunggu persetujuan', 'activities.approve', 'App\\Models\\Activity', 'pending', '/activities', ['cancel_requested_by'], 'cancel_status'),
    $alur('Pembatalan kegiatanmu DITOLAK', null, 'App\\Models\\Activity', 'rejected', '/activities', [], 'cancel_status', 'cancel_requested_by'),
    $alur('Pembatalan kegiatanmu disetujui', null, 'App\\Models\\Activity', 'approved', '/activities', [], 'cancel_status', 'cancel_requested_by'),
    $alur('LPJ menunggu diperiksa', 'activities.approve', 'App\\Models\\ActivityReport', 'submitted', '/activities'),

    $alur('Laporan keuangan menunggu review', 'finance.review', 'App\\Models\\FinanceReport', 'submitted', '/finance', ['submitted_by']),
    $alur('Laporan keuangan menunggu persetujuan', 'finance.approve', 'App\\Models\\FinanceReport', 'reviewed', '/finance', ['submitted_by', 'reviewed_by']),
    $alur('Laporan keuangan menunggu publikasi', 'finance.publish', 'App\\Models\\FinanceReport', 'approved', '/finance'),

    $alur('Sanggahan menunggu klarifikasi', 'finance.record', 'App\\Models\\FinanceDispute', 'open', '/finance/disputes', ['filed_by']),
    $alur('Sanggahan menunggu review', 'finance.review', 'App\\Models\\FinanceDispute', 'clarified', '/finance/disputes', ['filed_by', 'clarified_by']),
    $alur('Sanggahan menunggu keputusan', 'finance.approve', 'App\\Models\\FinanceDispute', 'reviewed', '/finance/disputes', ['filed_by', 'clarified_by', 'reviewed_by']),

    $alur('Peminjaman barang menunggu persetujuan', 'assets.loans', 'App\\Models\\AssetLoan', 'requested', '/inventory/loans', ['requested_by']),
];