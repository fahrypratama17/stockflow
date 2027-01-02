<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
  public function index(Request $request): Response {
    $user = $request->user();

    $lowStockQuery = $user->products()
      ->whereColumn('stock_qty', '<=', 'min_stock');

    return Inertia::render('dashboard', [
      'summary' => [
        'totalProducts' => $user->products()->count(),

        'lowStockProducts' => (clone $lowStockQuery)->count(),

        'totalTransactions' => $user->stockMovements()->count(),
      ],

      'lowStockProducts' => (clone $lowStockQuery)
        ->orderBy('stock_qty')
        ->orderBy('name')
        ->limit(5)
        ->get(['id', 'name', 'sku', 'unit', 'stock_qty', 'min_stock']),

      'recentMovements' => $user->stockMovements()
        ->with('product:id,name,unit')
        ->orderByDesc('created_at')
        ->orderByDesc('id')
        ->limit(5)
        ->get(['id', 'product_id', 'type', 'quantity', 'stock_before', 'stock_after', 'created_at']),
    ]);
  }
}
