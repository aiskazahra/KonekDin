<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Halaman utama (Login)
Route::get('/', function () {
    return Inertia::render('Auth/Login');
});

// Grup rute yang butuh login
Route::middleware(['auth'])->group(function () {
    
    // Dashboard Utama
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard');
    })->name('dashboard');

    // Halaman Cari Tutor (Contoh tambahan)
    Route::get('/tutor', function () {
        return Inertia::render('Tutor/Index');
    })->name('tutor');

});

require __DIR__.'/auth.php'; // Pastikan file auth bawaan Laravel tetap ada