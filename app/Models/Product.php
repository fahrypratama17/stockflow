<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

#[Fillable(['sku', 'name', 'unit', 'min_stock'])]

class Product extends Model
{
  use HasFactory, SoftDeletes;

  protected function casts(): array {
    return [
      'stock_qty' => 'integer',
      'min_stock' => 'integer',
    ];
  }

  public function user(): BelongsTo {
    return $this->belongsTo(User::class);
  }

  public function movements(): HasMany {
    return $this->hasMany(StockMovement::class);
  }
}
