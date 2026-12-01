<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\PasswordController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\MemberCardController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\StructureController;
use App\Http\Middleware\EnsureUserIsActive;
use Illuminate\Support\Facades\Route;

// Publik: website, verifikasi QR, berkas publik (tanpa login)
require __DIR__.'/modules/public.php';

Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('/login', [AuthenticatedSessionController::class, 'store']);
});

Route::middleware(['auth', EnsureUserIsActive::class])->group(function () {
    Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');

    Route::get('/dashboard', DashboardController::class)->name('dashboard');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::put('/password', [PasswordController::class, 'update'])->name('password.update');

    // Terbuka untuk semua anggota yang login
    Route::get('/struktur', StructureController::class)->name('structure');
    Route::get('/kartu-saya', [MemberCardController::class, 'mine'])->name('my-card');
    Route::get('/members/{member}/card', [MemberCardController::class, 'show'])->name('members.card');
    Route::get('/members/{member}/qr', [MemberCardController::class, 'qr'])->name('members.qr');

    // Modul (urutan dipertahankan; jalur statis harus sebelum wildcard)
    require __DIR__.'/modules/members.php';
    require __DIR__.'/modules/organization.php';
    require __DIR__.'/modules/activities.php';
    require __DIR__.'/modules/documentation.php';
    require __DIR__.'/modules/finance.php';
    require __DIR__.'/modules/inventory.php';
    require __DIR__.'/modules/partners.php';
    require __DIR__.'/modules/site.php';
    require __DIR__.'/modules/dues.php';
    require __DIR__.'/modules/system.php';
});