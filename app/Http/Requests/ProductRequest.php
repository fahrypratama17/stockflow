<?php

namespace App\Http\Requests;

use App\Models\Product;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Override;

class ProductRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool {
      $product = $this->route('product');

      if ($product instanceof Product) {
        return $this->user()?->can('update', $product) ?? false;
      }

      return $this->user() !== null;
    }

    #[Override]
    protected function prepareForValidation(): void {
      $this->merge([
        'sku' => strtoupper(trim((string) $this->input('sku', ''))),
        'name' => trim((string) $this->input('name', '')),
        'unit' => trim((string) $this->input('unit', '')),
      ]);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array {
      $uniqueSku = Rule::unique('products', 'sku')->where('user_id', $this->user()->id);

      $product = $this->route('product');

      if ($product instanceof Product) {
        $uniqueSku->ignore($product);
      }

      return [
        'sku' => ['required', 'string', 'max:64', 'regex:/^[A-Z0-9][A-Z0-9_-]*$/', $uniqueSku],
        'name' => ['required', 'string', 'max:255'],
        'unit' => ['required', 'string', 'max:20'],
        'min_stock' => ['required', 'integer', 'min:0'],
      ];
    }
}
