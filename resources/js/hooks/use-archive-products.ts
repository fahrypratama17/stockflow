import { Product } from '@/types/product';
import { router } from '@inertiajs/react';

export function archiveProducts(product: Product) {
  const confirmed = window.confirm(`Arsipkan produk "${product.name}"?`)

  if (confirmed) {
    router.delete(`/products/${product.id}`, {
      preserveScroll: true
    })
  }
}
