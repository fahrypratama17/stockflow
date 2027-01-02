<?php

use App\Models\User;

function opnameFixture(int $stock = 10): array
{
  $user = User::factory()->create([
    'email_verified_at' => now(),
  ]);

  $product = $user->products()->create([
    'sku' => 'OPN-001',
    'name' => 'Keyboard',
    'unit' => 'pcs',
    'min_stock' => 2,
  ]);

  $product->forceFill(['stock_qty' => $stock])->save();

  return [$user, $product];
}


test('opname menurunkan stok dan mencatat alasan', function () {
  [$user, $product] = opnameFixture();

  /** @var \Tests\TestCase $this */

  $this->actingAs($user)
    ->post(route('products.opname.store', $product), [
      'expected_stock' => 10,
      'physical_qty' => 7,
      'reason' => 'Tiga unit rusak saat pengecekan.',
    ])
    ->assertRedirect(route('products.index'));

  expect($product->fresh()->stock_qty)->toBe(7);

  $this->assertDatabaseHas('stock_movements', [
      'product_id' => $product->id,
      'user_id' => $user->id,
      'type' => 'adj',
      'quantity' => 3,
      'stock_before' => 10,
      'stock_after' => 7,
      'note' => 'Tiga unit rusak saat pengecekan.',
  ]);
});

test('opname tetap tercatat saat jumlah fisik sama', function () {
  [$user, $product] = opnameFixture();

  /** @var \Tests\TestCase $this */

  $this->actingAs($user)
    ->post(route('products.opname.store', $product), [
      'expected_stock' => 10,
      'physical_qty' => 10,
      'reason' => 'Hasil hitung sesuai stok sistem.',
    ])
    ->assertRedirect(route('products.index'));

  expect($product->fresh()->stock_qty)->toBe(10);

  $this->assertDatabaseHas('stock_movements', [
    'product_id' => $product->id,
    'type' => 'adj',
    'quantity' => 0,
    'stock_before' => 10,
    'stock_after' => 10,
  ]);
});

test('form lama tidak boleh menimpa stok yang sudah berubah', function () {
  [$user, $product] = opnameFixture();

  $product->forceFill(['stock_qty' => 12])->save();

  /** @var \Tests\TestCase $this */

  $this->actingAs($user)
    ->post(route('products.opname.store', $product), [
      'expected_stock' => 10,
      'physical_qty' => 7,
      'reason' => 'Hasil hitung rak A.',
    ])
    ->assertSessionHasErrors('expected_stock');

  expect($product->fresh()->stock_qty)->toBe(12);

  $this->assertDatabaseCount('stock_movements', 0);
});

test('pengguna lain tidak boleh opname produk orang lain', function () {
  [$owner, $product] = opnameFixture();

  $otherUser = User::factory()->create([
    'email_verified_at' => now(),
  ]);

  /** @var \Tests\TestCase $this */

  $this->actingAs($otherUser)
    ->post(route('products.opname.store', $product), [
      'expected_stock' => 10,
      'physical_qty' => 7,
      'reason' => 'Hitung ulang.',
    ])
    ->assertForbidden();

  expect($product->fresh()->stock_qty)->toBe(10);

  $this->assertDatabaseCount('stock_movements', 0);
});
