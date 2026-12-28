<?php

use App\Models\User;


function stockFlowInventoryFixture(): array {
  $user = User::factory()->create([
    'email_verified_at' => now(),
  ]);

  $product = $user->products()->create([
    'sku' => 'BRG-001',
    'name' => 'Keyboard',
    'unit' => 'pcs',
    'min_stock' => 2,
  ]);

  return [$user, $product];
}

test('transaksi berulang memperbarui stok dan mencatat setiap perubahan', function() {
  /** @var \Tests\TestCase $this */

  [$user, $product] = stockFlowInventoryFixture();

  $this->actingAs($user)
    ->post("/products/{$product->id}/movements", [
      'type' => 'in',
      'quantity' => 10,
      'note' => 'Pembelian'
    ])
    ->assertRedirect(route('products.index'));

  $this->actingAs($user)
    ->post("/products/{$product->id}/movements", [
      'type' => 'out',
      'quantity' => 6,
    ])
    ->assertRedirect(route('products.index'));

  expect($product->fresh()->stock_qty)->toBe(4);

    $this->assertDatabaseCount('stock_movements', 2);

    $this->assertDatabaseHas('stock_movements', [
        'product_id' => $product->id,
        'type' => 'in',
        'quantity' => 10,
        'stock_before' => 0,
        'stock_after' => 10,
    ]);

    $this->assertDatabaseHas('stock_movements', [
        'product_id' => $product->id,
        'type' => 'out',
        'quantity' => 6,
        'stock_before' => 10,
        'stock_after' => 4,
    ]);
});

test('stok keluar melebihi stok tersedia ditolak tanpa mencatat transaksi', function () {
    /** @var \Tests\TestCase $this */

    [$user, $product] = stockflowInventoryFixture();

    $this->actingAs($user)
        ->post("/products/{$product->id}/movements", [
            'type' => 'in',
            'quantity' => 5,
        ])
        ->assertRedirect(route('products.index'));

    $this->actingAs($user)
        ->post("/products/{$product->id}/movements", [
            'type' => 'out',
            'quantity' => 6,
        ])
        ->assertSessionHasErrors(['quantity']);

    expect($product->fresh()->stock_qty)->toBe(5);

    // Hanya transaksi masuk yang tersimpan.
    $this->assertDatabaseCount('stock_movements', 1);
});

test('jumlah nol pecahan dan negatif ditolak', function () {
    /** @var \Tests\TestCase $this */

    [$user, $product] = stockflowInventoryFixture();

    foreach ([0, -1, 1.5] as $quantity) {
        $this->actingAs($user)
            ->post("/products/{$product->id}/movements", [
                'type' => 'in',
                'quantity' => $quantity,
            ])
            ->assertSessionHasErrors(['quantity']);
    }

    expect($product->fresh()->stock_qty)->toBe(0);
    $this->assertDatabaseCount('stock_movements', 0);
});

test('pengguna tidak bisa mengubah stok produk milik akun lain', function () {
    /** @var \Tests\TestCase $this */

    [$owner, $product] = stockflowInventoryFixture();

    $otherUser = User::factory()->create([
        'email_verified_at' => now(),
    ]);

    $this->actingAs($otherUser)
        ->post("/products/{$product->id}/movements", [
            'type' => 'in',
            'quantity' => 10,
        ])
        ->assertForbidden();

    expect($product->fresh()->stock_qty)->toBe(0);
    $this->assertDatabaseCount('stock_movements', 0);
});
