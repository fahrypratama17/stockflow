<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\StockMovementController;
use App\Http\Controllers\StockOpnameController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'Welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
  Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

  Route::resource('products', ProductController::class)->except(['show']);

  Route::get('/products/{product}/stock', [StockMovementController::class, 'create'])->name('products.stock.create');
  Route::post('/products/{product}/movements', [StockMovementController::class, 'store'])->name('products.stock.store');

  Route::get('/products/{product}/opname', [StockOpnameController::class, 'create'])->name('products.opname.create');
  Route::post('/products/{product}/opname', [StockOpnameController::class, 'store'])->name('products.opname.store');

  Route::get('/movements', [StockMovementController::class, 'index',])->name('movements.index');
});

require __DIR__.'/settings.php';
