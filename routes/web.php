<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\StockMovementController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome/Welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
  Route::inertia('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

  Route::resource('products', ProductController::class)->except(['show']);

  Route::get('/products/{product}/stock', [StockMovementController::class, 'create'])->name('products.stock.create');
  Route::post('/products/{product}/movements', [StockMovementController::class, 'store'])->name('products.stock.store');

  Route::get('/movements', [StockMovementController::class, 'index',])->name('movements.index');
});

require __DIR__.'/settings.php';
