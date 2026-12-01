<?php

use App\Http\Controllers\OrganizationController;
use Illuminate\Support\Facades\Route;

// Data master organisasi
Route::prefix('organisasi')->name('organization.')->group(function () {
    Route::get('/', [OrganizationController::class, 'index'])->name('index')->middleware('can:organization.view');

    Route::middleware('can:organization.manage')->group(function () {
        Route::post('/divisi', [OrganizationController::class, 'storeDivision'])->name('divisions.store');
        Route::put('/divisi/{division}', [OrganizationController::class, 'updateDivision'])->name('divisions.update');
        Route::delete('/divisi/{division}', [OrganizationController::class, 'destroyDivision'])->name('divisions.destroy');

        Route::post('/jabatan', [OrganizationController::class, 'storePosition'])->name('positions.store');
        Route::put('/jabatan/{position}', [OrganizationController::class, 'updatePosition'])->name('positions.update');
        Route::delete('/jabatan/{position}', [OrganizationController::class, 'destroyPosition'])->name('positions.destroy');

        Route::post('/periode', [OrganizationController::class, 'storePeriod'])->name('periods.store');
        Route::put('/periode/{period}', [OrganizationController::class, 'updatePeriod'])->name('periods.update');
        Route::delete('/periode/{period}', [OrganizationController::class, 'destroyPeriod'])->name('periods.destroy');
    });
});
