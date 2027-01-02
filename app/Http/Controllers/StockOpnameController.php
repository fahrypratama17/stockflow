<?php

namespace App\Http\Controllers;

use App\Actions\RecordStockOpname;
use App\Http\Requests\StockOpnameRequest;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class StockOpnameController extends Controller
{
  public function create(Product $product): Response
  {
    Gate::authorize('update', $product);

    return Inertia::render('products/StockOpname', [
      'product' => $product->only(['id', 'name', 'sku', 'unit', 'stock_qty']),
    ]);
  }

  public function store(
    StockOpnameRequest $request,
    Product $product,
    RecordStockOpname $recorder
  ): RedirectResponse {
    $recorder->handle(
      $request->user(),
      $product,
      $request->validated()
    );

    return redirect()
      ->route('products.index')
      ->with('success', 'Stock opname berhasil dicatat.');
  }
}
