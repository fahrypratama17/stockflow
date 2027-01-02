<?php

namespace App\Actions;

use App\Models\Product;
use App\Models\StockMovement;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class RecordStockOpname
{

  public function handle(User $user, Product $product, array $data): StockMovement {
    return DB::transaction(function () use ($user, $product, $data) {
      $lockedProduct = $user->products()
        ->whereKey($product->getKey())
        ->lockForUpdate()
        ->firstOrFail();

      $before = (int) $lockedProduct->stock_qty;
      $expected = (int) $data['expected_stock'];
      $after = (int) $data['physical_qty'];

      if ($before !== $expected) {
        throw ValidationException::withMessages([
          'expected_stock' => 'Stok sistem berubah sejak halaman dibuka. Muat ulang halaman, lalu periksa kembali jumlah fisiknya.',
        ]);
      }

      $difference = $after - $before;

      if ($difference !== 0) {
        $lockedProduct->stock_qty = $after;
        $lockedProduct->save();
      }

      return $lockedProduct->movements()->create([
        'user_id' => $user->getKey(),
        'type' => 'adj',
        'quantity' => abs($difference),
        'stock_before' => $before,
        'stock_after' => $after,
        'note' => trim($data['reason']),
      ]);
  }, 3);
  }
}
