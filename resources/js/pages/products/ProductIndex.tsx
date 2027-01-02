import { ProductProps } from "@/types/product";
import { archiveProducts } from "../../hooks/use-archive-products";
import { Form, Head, Link } from "@inertiajs/react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import StockStatusBadge from "@/components/stock-status-badge";

const ProductIndex = ({ products, filters }: ProductProps) => {
  return (
    <>
      <Head title="Produk" />

      <main className="mx-auto w-full flex-1 space-y-6 px-4 py-8 md:px-8">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="mt-2 text-3xl font-bold">Produk</h1>

            <p className="mt-2 text-sm text-muted-foreground">
              Kelola katalog dan pantau jumlah stok.
            </p>
          </div>

          <Link
            href="/products/create"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Tambah Produk
          </Link>
        </header>

        <section className="rounded-xl border bg-card p-4 shadow-sm md:p-6">
          <Form
            action="/products"
            method="get"
            className="flex flex-wrap gap-2"
          >
            <div className="relative min-w-56 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                name="search"
                type="search"
                placeholder="Cari nama atau SKU..."
                defaultValue={filters.search}
                className="pl-9"
              />
            </div>

            <Button type="submit">Cari</Button>

            {filters.search && (
              <Link
                href="/products"
                className="inline-flex items-center rounded-lg px-3 text-sm text-muted-foreground hover:text-foreground"
              >
                Reset
              </Link>
            )}
          </Form>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-160 text-left text-sm">
              <thead className="border-b text-muted-foreground">
                <tr>
                  <th className="pb-3 font-medium">Produk</th>
                  <th className="pb-3 font-medium">SKU</th>
                  <th className="pb-3 text-right font-medium">Stok</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 text-right font-medium">Aksi</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {products.data.map((product) => (
                  <tr key={product.id}>
                    <td className="py-4 pr-4 font-medium">{product.name}</td>
                    <td className="py-4 pr-4 font-mono text-xs text-muted-foreground">
                      {product.sku}
                    </td>
                    <td className="py-4 pr-4 text-right tabular-nums">
                      {product.stock_qty} {product.unit}
                    </td>
                    <td className="py-4 pr-4">
                      <StockStatusBadge
                        stock={product.stock_qty}
                        minimumStock={product.min_stock}
                      />
                    </td>
                      <td className="py-4 text-right">
                        <Link
                          href={`/products/${product.id}/stock`}
                          className="mr-4 font-medium text-primary hover:underlines"
                        >
                          Ubah stok
                        </Link>
                        <Link
                          href={`/products/${product.id}/opname`}
                          className="mr-4 font-medium text-primary hover:underline"
                        >
                          Opname
                        </Link>
                        <Link
                          href={`/products/${product.id}/edit`}
                          className="mr-4 font-medium text-primary hover:underline"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => archiveProducts(product)}
                          className="font-medium text-destructive hover:underline"
                        >
                          Arsipkan
                        </button>
                      </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {products.data.length === 0 && (
              <p className="py-12 text-center text-sm text-muted-foreground">
                {filters.search
                  ? "Produk tidak ditemukan"
                  : "Belum ada produk. Tambahkan produk pertamamu."}
              </p>
            )}
          </div>

          {products.last_page > 1 && (
            <div className="mt-5 flex items-center justify-between border-t pt-5 text-sm">
              <p className="text-muted-foreground">
                Halaman {products.current_page} dari {products.last_page}
              </p>

              <div className="flex gap-3">
                {products.prev_page_url && (
                  <Link href={products.prev_page_url}>Sebelumnya</Link>
                )}

                {products.next_page_url && (
                  <Link href={products.next_page_url}>Berikutnya</Link>
                )}
              </div>
            </div>
          )}
        </section>
      </main>
    </>
  );
};

export default ProductIndex;
