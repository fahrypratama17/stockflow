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
use Carbon\CarbonImmutable;
use DateTimeImmutable;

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
    $user = $request->user();

    $products = $user->products()
      ->withTrashed()
      ->orderBy('name')
      ->get(['id', 'name', 'sku', 'deleted_at']);

    $requestedProductId = $request->query('product_id');

    $productId = is_string($requestedProductId)
      && ctype_digit($requestedProductId)
      && $products->contains('id', (int) $requestedProductId)
        ? $requestedProductId
        : '';

    $requestedType = $request->query('type');

    $type = in_array($requestedType, ['in', 'out', 'adj'], true) ? $requestedType : '';

    $validDate = static function (mixed $value): string {
      if (!is_string($value)) {
        return '';
      }

      $date = DateTimeImmutable::createFromFormat('!Y-m-d', $value);

      return $date !== false && $date->format('Y-m-d') === $value
        ? $value
        : '';
    };

    $dateFrom = $validDate($request->query('date_from'));
    $dateTo = $validDate($request->query('date_to'));

    $filterError = $dateFrom !== ''
      && $dateTo !== ''
      && $dateTo < $dateFrom
        ? 'Tanggal akhir harus sama dengan atau setelah tanggal mulai.'
        : null;

    $filters = [
      'product_id' => $productId,
      'type' => $type,
      'date_from' => $dateFrom,
      'date_to' => $dateTo,
    ];

    $movements = $user
      ->stockMovements()
      ->with('product:id,name,sku,unit')
      ->when($productId !== '', fn ($query) => $query->where('product_id', $productId))
      ->when($type !== '', fn ($query) => $query->where('type', $type))
      ->when(
        $dateFrom !== '' && $filterError === null,
        fn ($query) => $query->where(
          'created_at',
          '>=',
          CarbonImmutable::parse($dateFrom, 'Asia/Jakarta')
            ->startOfDay()
            ->utc()
        )
      )
      ->when(
        $dateTo !== '' && $filterError === null,
        fn ($query) => $query->where(
          'created_at',
          '<',
          CarbonImmutable::parse($dateTo, 'Asia/Jakarta')
            ->addDay()
            ->startOfDay()
            ->utc()
        )
      )
      ->orderByDesc('created_at')
      ->orderbyDesc('id')
      ->paginate(15)
      ->appends(array_filter(
        $filters,
        fn (string $value) => $value !== ''
      ));

    return Inertia::render('movements/MovementIndex', [
      'movements' => $movements,
      'products' => $products,
      'filters' => $filters,
      'filterError' => $filterError,
    ]);
  }
}
