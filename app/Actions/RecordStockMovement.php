<?php

namespace App\Actions;

use App\Models\Product;
use App\Models\StockMovement;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class RecordStockMovement
{
  public function handle(User $user, Product $product, array $data): StockMovement {
    return DB::transaction(function () use ($user, $product, $data) {
      $lockedProduct = $user->products()
          ->whereKey($product->getKey())
          ->lockForUpdate()
          ->firstOrFail();

      $before = (int) $lockedProduct->stock_qty;
      $quantity = (int) $data['quantity'];

      $after = $data['type'] === 'in'
          ? $before + $quantity
          : $before - $quantity;

      if ($after < 0) {
          throw ValidationException::withMessages([
              'quantity' => "Stok tidak cukup. Stok tersedia: {$before}.",
          ]);
      }

      if ($after > 2_147_483_647) {
          throw ValidationException::withMessages([
              'quantity' => 'Jumlah stok melebihi batas yang didukung.',
          ]);
      }

      $lockedProduct->stock_qty = $after;
      $lockedProduct->save();

      return $lockedProduct->movements()->create([
          'user_id' => $user->getKey(),
          'type' => $data['type'],
          'quantity' => $quantity,
          'stock_before' => $before,
          'stock_after' => $after,
          'note' => $data['note'] ?? null,
      ]);
    }, 3);
  }
}
