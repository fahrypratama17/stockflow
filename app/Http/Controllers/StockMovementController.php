<?php

namespace App\Http\Controllers;

use App\Actions\RecordStockMovement;
use App\Http\Requests\StockMovementRequest;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class StockMovementController extends Controller
{
    public function create(Product $product): Response {
      Gate::authorize('update', $product);

      return Inertia::render('products/StockForm', [
        'product' => $product->only([
          'id', 'name', 'sku', 'unit', 'stock_qty'
        ]),
      ]);
    }

    public function store(StockMovementRequest $request, Product $product, RecordStockMovement $recorder): RedirectResponse {
      $recorder->handle($request->user(), $product, $request->validated());

      return redirect()->route('products.index')->with('success', 'Transaksi stok berhasil dicatat.');
    }
}
