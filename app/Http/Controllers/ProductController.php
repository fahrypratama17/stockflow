<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProductRequest;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request):Response {
      $search = trim((string) $request->query('search', ''));

      $products = $request->user()
        ->products()
        ->when($search !== '', function ($query) use ($search) {
          $query->where(function ($query) use ($search) {
            $query
              ->where('name', 'ilike', "%{$search}%")
              ->orWhere('sku', 'ilike', "%{$search}%");
          });
        })
        ->orderBy('name')
        ->paginate(10)
        ->withQueryString();

      return Inertia::render('products/index', [
        'products' => $products,
        'filters' => ['search' => $search],
      ]);
    }

  public function create(): Response {
    return Inertia::render('products/form', [
      'product' => null,
    ]);
  }

  public function store(ProductRequest $request): RedirectResponse {
    $request->user()
      ->products()
      ->create($request->validated());

    return redirect()
      ->route('products.index')
      ->with('success', 'Produk berhasil ditambahkan.');
  }

  public function edit(Product $products): Response {
    Gate::authorize('view', $products);

    return Inertia::render('products/form', [
      'product' => $products->only(['id', 'sku', 'name', 'unit', 'min_stock']),
    ]);
  }

  public function update(ProductRequest $request, Product $product): RedirectResponse {
    Gate::authorize('update', $product);

    $product->update($request->validated());

    return redirect()
      ->route('products.index')
      ->with('success', 'Produk berhasil diperbarui.');
  }

  public function destroy(Request $request, Product $product): RedirectResponse {
    Gate::authorize('delete', $product);

    $product->delete();

    return redirect()
      ->route('products.index')
      ->with('success', 'Produk berhasil diarsipkan.');
  }
}
