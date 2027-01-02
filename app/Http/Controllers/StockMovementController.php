<?php

namespace App\Http\Controllers;

use App\Actions\RecordStockMovement;
use App\Http\Requests\StockMovementRequest;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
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

    public function index(Request $request): Response {
      $requestedType = $request->query('type');

      $type = in_array($requestedType, ['in', 'out', 'adj'], true) ? $requestedType : '';

      $movements = $request->user()
        ->stockMovements()
        ->with('product:id,name,sku,unit')
        ->when($type !== '', function ($query) use ($type) {
          $query->where('type', $type);
        })
        ->orderByDesc('created_at')
        ->orderbyDesc('id')
        ->paginate(15)
        ->withQueryString();

      return Inertia::render('movements/MovementIndex', [
        'movements' => $movements,
        'filters' => ['type' => $type],
      ]);
    }
}
