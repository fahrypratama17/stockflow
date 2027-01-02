import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { FilterProps } from "@/types/movement";
import { Form, Link } from "@inertiajs/react";

export default function MovementFilters({
  products,
  filters,
  hasFilters,
}: FilterProps) {
  return (
    <Form
      key={[
        filters.product_id,
        filters.type,
        filters.date_from,
        filters.date_to,
      ].join("|")}
      action="/movements"
      method="get"
      className="mb-6 grid gap-4 rounded-xl border border-border bg-secondary/40 p-4 md:grid-cols-2 xl:grid-cols-4"
    >
      <div className="space-y-2">
        <label htmlFor="product_id" className="text-sm font-medium">
          Produk
        </label>
        <select
          id="product_id"
          name="product_id"
          defaultValue={filters.product_id}
          className="h-10 w-full rounded-md border-input bg-background px-3 text-sm"
        >
          <option value="">Semua produk</option>
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name} · {product.sku}
              {product.deleted_at ? " (diarsipkan)" : ""}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="type" className="text-sm font-medium">
          Jenis transaksi
        </label>
        <select
          id="type"
          name="type"
          defaultValue={filters.type}
          className="h-10 w-full rounded-md border-input bg-background px-3 text-sm"
        >
          <option value="">Semua jenis</option>
          <option value="in">Stok masuk</option>
          <option value="out">Stok keluar</option>
          <option value="adj">Opname</option>
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="date_from" className="text-sm font-medium">
          Dari tanggal
        </label>
        <Input
          id="date_from"
          name="date_from"
          type="date"
          defaultValue={filters.date_from}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="date_to" className="text-sm font-medium">
          Sampai tanggal
        </label>
        <Input
          id="date_to"
          name="date_to"
          type="date"
          defaultValue={filters.date_to}
          min={filters.date_from || undefined}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 md:col-span-2 xl:col-span-4">
        <Button type="submit">Terapkan filter</Button>
        {hasFilters && (
          <Link
            href="/movements"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Reset filter
          </Link>
        )}
      </div>
    </Form>
  );
}
