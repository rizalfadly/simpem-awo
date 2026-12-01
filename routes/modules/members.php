<?php

use App\Http\Controllers\MemberAssignmentController;
use App\Http\Controllers\MemberController;
use Illuminate\Support\Facades\Route;

// Keanggotaan
Route::prefix('members')->name('members.')->group(function () {
    Route::get('/', [MemberController::class, 'index'])->name('index')->middleware('can:members.view');
    Route::get('/create', [MemberController::class, 'create'])->name('create')->middleware('can:members.create');
    Route::post('/', [MemberController::class, 'store'])->name('store')->middleware('can:members.create');
    Route::get('/{member}', [MemberController::class, 'show'])->name('show')->middleware('can:members.view');
    Route::get('/{member}/edit', [MemberController::class, 'edit'])->name('edit')->middleware('can:members.update');
    Route::put('/{member}', [MemberController::class, 'update'])->name('update')->middleware('can:members.update');
    Route::patch('/{member}/status', [MemberController::class, 'changeStatus'])->name('status')->middleware('can:members.update');
    Route::post('/{member}/regenerate-qr', [MemberController::class, 'regenerateQr'])->name('regenerate-qr')->middleware('can:members.update');
    Route::post('/{member}/account', [MemberController::class, 'activateAccount'])->name('account')->middleware('can:members.activate-account');
    Route::delete('/{member}', [MemberController::class, 'destroy'])->name('destroy')->middleware('can:members.delete');
    Route::post('/{member}/assignments', [MemberAssignmentController::class, 'store'])->name('assignments.store')->middleware('can:members.assign');
});
Route::patch('/assignments/{assignment}/end', [MemberAssignmentController::class, 'end'])->name('assignments.end')->middleware('can:members.assign');
Route::delete('/assignments/{assignment}', [MemberAssignmentController::class, 'destroy'])->name('assignments.destroy')->middleware('can:members.assign');
