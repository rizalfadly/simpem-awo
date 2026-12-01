<?php

use App\Http\Controllers\DueBillingController;
use App\Http\Controllers\DueChargeController;
use App\Http\Controllers\DueReportController;
use App\Http\Controllers\DueTypeController;
use App\Http\Controllers\MyDuesController;
use Illuminate\Support\Facades\Route;

// Manajemen iuran (tagihan, pembayaran -> kas masuk, tunggakan, rekap)
Route::prefix('dues')->name('dues.')->group(function () {
    Route::get('/me', MyDuesController::class)->name('mine');

    Route::get('/types', [DueTypeController::class, 'index'])->name('types.index')->middleware('can:dues.manage');
    Route::post('/types', [DueTypeController::class, 'store'])->name('types.store')->middleware('can:dues.manage');
    Route::put('/types/{type}', [DueTypeController::class, 'update'])->name('types.update')->middleware('can:dues.manage');
    Route::delete('/types/{type}', [DueTypeController::class, 'destroy'])->name('types.destroy')->middleware('can:dues.manage');
    Route::post('/types/{type}/exemptions', [DueTypeController::class, 'storeExemption'])->name('types.exemptions.store')->middleware('can:dues.manage');
    Route::delete('/exemptions/{exemption}', [DueTypeController::class, 'destroyExemption'])->name('exemptions.destroy')->middleware('can:dues.manage');

    Route::get('/billings', [DueBillingController::class, 'index'])->name('billings.index')->middleware('can:dues.view');
    Route::get('/billings/create', [DueBillingController::class, 'create'])->name('billings.create')->middleware('can:dues.manage');
    Route::post('/billings', [DueBillingController::class, 'store'])->name('billings.store')->middleware('can:dues.manage');
    Route::get('/billings/{billing}', [DueBillingController::class, 'show'])->name('billings.show')->middleware('can:dues.view');
    Route::post('/billings/{billing}/sync', [DueBillingController::class, 'sync'])->name('billings.sync')->middleware('can:dues.manage');
    Route::delete('/billings/{billing}', [DueBillingController::class, 'destroy'])->name('billings.destroy')->middleware('can:dues.manage');
    Route::post('/billings/{billing}/pay-selected', [DueBillingController::class, 'paySelected'])->name('billings.pay-selected')->middleware(['can:dues.manage', 'can:finance.record']);

    // Mencatat/membatalkan pembayaran = menulis ke buku kas, jadi butuh dues.manage DAN finance.record.
    Route::post('/charges/{charge}/payments', [DueChargeController::class, 'pay'])->name('charges.pay')->middleware(['can:dues.manage', 'can:finance.record']);
    Route::post('/charges/{charge}/waive', [DueChargeController::class, 'waive'])->name('charges.waive')->middleware('can:dues.manage');
    Route::delete('/payments/{payment}', [DueChargeController::class, 'void'])->name('payments.void')->middleware(['can:dues.manage', 'can:finance.record']);

    Route::get('/arrears', [DueReportController::class, 'arrears'])->name('arrears')->middleware('can:dues.view');
    Route::get('/recap', [DueReportController::class, 'recap'])->name('recap')->middleware('can:dues.view');
    Route::get('/recap/export', [DueReportController::class, 'export'])->name('recap.export')->middleware('can:dues.view');
});
