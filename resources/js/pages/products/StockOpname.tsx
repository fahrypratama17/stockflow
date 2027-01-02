import InputError from "@/components/input-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStockOpname } from "@/hooks/use-stock-opname";
import { FormProduct } from "@/types/product";
import { Head, Link } from "@inertiajs/react";
import { ArrowLeft, ClipboardCheck, RotateCcw } from "lucide-react";

const StockOpname = ({ product }: { product: FormProduct }) => {
  const {
    data,
    setData,
    errors,
    processing,
    validCount,
    difference,
    handleSubmit,
  } = useStockOpname(product);

  return (
    <>
      <Head title={`Stok opname - ${product.name}`} />

      <main className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-4 py-8 md:px-8">
        <header>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Kembali ke produk
          </Link>

          <div className="mt-6 flex items-start gap-4">
            <span className="rounded-xl bg-accent p-3 text-primary">
              <ClipboardCheck className="size-6" />
            </span>

            <div>
              <h1 className="text-3xl font-bold">Stok opname</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                {product.name} · {product.sku}
              </p>
            </div>
          </div>
        </header>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-xl border bg-card p-6 shadow-sm"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-secondary p-5">
              <p className="text-sm text-muted-foreground">Stok sistem</p>
              <p className="mt-2 text-3xl font-bold tabular-nums">
                {product.stock_qty}{" "}
                <span className="text-base font-medium">{product.unit}</span>
              </p>
            </div>

            <div className="rounded-xl bg-accent p-5">
              <p className="text-sm text-accent-foreground">
                Selisih sementara
              </p>
              <p className="mt-2 text-3xl font-bold tabular-nums text-accent-foreground">
                {difference === null
                  ? "-"
                  : `${difference > 0 ? "+" : ""}${difference}`}{" "}
                {difference !== null && (
                  <span className="text-base font-medium">{product.unit}</span>
                )}
              </p>
            </div>
          </div>

          {errors.expected_stock && (
            <div
              role="alert"
              className="rounded-xl border border-stock-low-text/20 bg-stock-low-bg p-4 text-stock-low-text"
            >
              <InputError message={errors.expected_stock} />

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-3 inline-flex items-center gap-2 font-semibold underline"
              >
                <RotateCcw className="size-4" />
                Muat ulang halaman
              </button>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="physical_qty">Jumlah fisik yang dihitung</Label>

            <Input
              id="physical_qty"
              type="number"
              min="0"
              max="2147483647"
              step="1"
              required
              value={data.physical_qty}
              onChange={(event) => setData("physical_qty", event.target.value)}
              placeholder="Contoh: 7"
              className="h-11 rounded-xl"
            />

            <InputError message={errors.physical_qty} />

            <p className="text-xs text-muted-foreground">
              Masukkan 0 jika barang fisik tidak ditemukan.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason">Alasan atau hasil pengecekan</Label>

            <textarea
              id="reason"
              required
              minLength={3}
              maxLength={500}
              rows={4}
              value={data.reason}
              onChange={(event) => setData("reason", event.target.value)}
              placeholder="Contoh: Tiga unit rusak ditemukan saat pengecekan rak."
              className="w-full rounded-xl border border-input bg-background px-3 py-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            />

            <InputError message={errors.reason} />

            {validCount && (
              <div className="rounded-xl border border-border bg-background p-4 text-sm">
                Stok setelah opname{" "}
                <strong className="tabular-nums">
                  {data.physical_qty} {product.unit}
                </strong>
              </div>
            )}

            <div className="flex justify-end gap-3 border-t pt-5">
              <Link
                href="/products"
                className="inline-flex items-center px-3 text-sm text-muted-foreground hover:text-foreground"
              >
                Batal
              </Link>

              <Button
                type="submit"
                disabled={
                  processing || !validCount || data.reason.trim().length < 3
                }
              >
                {processing ? "Menyimpan..." : "Simpan hasil opname"}
              </Button>
            </div>
          </div>
        </form>
      </main>
    </>
  );
};

export default StockOpname;
