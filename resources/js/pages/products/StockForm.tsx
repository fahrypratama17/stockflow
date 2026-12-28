import InputError from "@/components/input-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStockForm } from "@/hooks/use-stock-form";
import { FormProduct, StockFormData } from "@/types/product";
import { Head, Link } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";

const StockForm = ({ product }: { product: FormProduct }) => {
  const {
    data,
    setData,
    processing,
    errors,
    validQuantity,
    estimatedStock,
    handleSubmit,
  } = useStockForm(product);

  return (
    <>
      <Head title={`Transaksi stok - ${product.name}`} />

      <main className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-4 py-8 md:px-8">
        <header>
          <Link
            href="/products"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft size={16} /> Kembali ke produk
          </Link>

          <h1 className="mt-4 text-3xl font-bold">Catat transaksi stok</h1>

          <p className="mt-2 text-sm text-muted-foreground">
            {product.name} · {product.sku}
          </p>
        </header>

        <div className="rounded-xl border bg-card p-5">
          <p className="text-sm text-muted-foreground">Stok saat ini</p>

          <p className="mt-1 text-3xl font-bold tabular-nums">
            {product.stock_qty} {product.unit}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl border bg-card p-6 shadow-sm"
        >
          <div className="space-y-2">
            <Label htmlFor="type">Jenis transaksi</Label>

            <select
              id="type"
              value={data.type}
              onChange={(event) =>
                setData("type", event.target.value as StockFormData["type"])
              }
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="in">Stok masuk</option>
              <option value="out">Stok keluar</option>
            </select>

            <InputError message={errors.type} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity">Jumlah</Label>

            <Input
              id="quantity"
              type="number"
              min="1"
              step="1"
              required
              value={data.quantity}
              onChange={(event) => setData("quantity", event.target.value)}
              placeholder="Masukkan jumlah"
            />

            <InputError message={errors.quantity} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="note">Catatan (opsional)</Label>

            <textarea
              id="note"
              value={data.note}
              onChange={(event) => setData("note", event.target.value)}
              maxLength={500}
              rows={3}
              placeholder="Contoh: Pembelian dari pemasok"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />

            <InputError message={errors.note} />
          </div>

          {estimatedStock !== null && (
            <p className="rounded-lg bg-secondary px-4 py-3 text-sm">
              Perkiraan stok setelah transaksi:
              <strong className="tabular-nums">
                {estimatedStock} {product.unit}
              </strong>
            </p>
          )}

          <div className="flex justify-end gap-3 border-t pt-5">
            <Link
              href="/products"
              className="inline-flex items-center px-3 text-sm"
            >
              Batal
            </Link>

            <Button type="submit" disabled={processing}>
              {processing ? "Menyimpan..." : "Simpan transaksi"}
            </Button>
          </div>
        </form>
      </main>
    </>
  );
};

export default StockForm;
