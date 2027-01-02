<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('Dashboard menampilkan stok pada atau di bawah minimum milik pengguna', function () {
  /** @var \Tests\TestCase $this */

  $user = User::factory()->create([
    'email_verified_at' => now(),
  ]);

  $otherUser = User::factory()->create([
    'email_verified_at' => now(),
  ]);

  $makeProduct = function (
    User $owner,
    string $sku,
    int $stock,
    int $minimum
  ) {
    $product = $owner->products()->create([
      'sku' => $sku,
      'name' => $sku,
      'unit' => 'pcs',
      'min_stock' => $minimum,
    ]);

    $product->forceFill(['stock_qty' => $stock])->save();

    return $product;
  };

  $empty = $makeProduct($user, 'KOSONG', 0, 5);
  $atMinimum = $makeProduct($user, 'BATAS', 5, 5);
  $makeProduct($user, 'AMAN', 6, 5);
  $makeProduct($otherUser, 'PUNYA-ORANG-LAIN', 0, 5);

  $archived = $makeProduct($user, 'ARSIP', 0, 5);
  $archived->delete();

  $this->actingAs($user)
    ->get(route('dashboard'))
    ->assertOk()
    ->assertInertia(fn (Assert $page) => $page
      ->component('dashboard')
      ->where('summary.totalProducts', 3)
      ->where('summary.lowStockProducts', 2)
      ->has('lowStockProducts', 2)
      ->where('lowStockProducts.0.id', $empty->id)
      ->where('lowStockProducts.1.id', $atMinimum->id)
    );
});
