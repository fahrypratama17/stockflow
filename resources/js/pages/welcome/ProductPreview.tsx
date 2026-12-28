import { ArrowDownUp, CheckCircle2, Package, TrendingUp } from "lucide-react";

const ProductPreview = () => {
  return (
    <div
      data-hero
      className="welcome-preview relative mx-auto w-full max-w-xl rounded-4xl border border-border bg-card p-4 shadow-2xl shadow-primary/10 sm:p-6"
    >
      <div className="mb-6 flex items-center justify-between border-b border-border pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Contoh tampilan
          </p>
          <h2 className="mt-1 text-lg font-bold">Ringkasan inventaris</h2>
        </div>

        <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <Package className="size-5" />
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-secondary p-5">
          <p className="text-sm text-muted-foreground">Total produk</p>
          <p className="mt-3 text-3xl font-bold">128</p>
          <p className="mt-2 text-xs text-muted-foreground">
            Dalam katalog produk
          </p>
        </div>

        <div className="rounded-2xl bg-accent p-5">
          <p className="text-sm text-accent-foreground">Perlu perhatian</p>
          <p className="mt-3 text-3xl font-bold text-accent-foreground">08</p>
          <p className="mt-2 text-xs text-accent-foreground">
            Stok mencapai batas minimum
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-xl bg-secondary/70 p-3">
            <span className="flex items-center gap-3 text-sm font-medium">
              <span className="flex size-9 items-center justify-center rounded-lg bg-stock-safe-bg text-stock-safe-bg">
                <TrendingUp className="size-4" />
              </span>
              Keyboard mekanik
            </span>
            <span className="text-sm font-bold text-stock-safe-text">+12</span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-secondary/70 p-3">
            <span className="flex items-center gap-3 text-sm font-medium">
              <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <ArrowDownUp className="size-4" />
              </span>
              Mouse Wireless
            </span>
            <span className="text-sm font-bold">-3</span>
          </div>
        </div>
      </div>

      <div className="welcome-floating absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium shadow-lg sm:flex">
        <CheckCircle2 className="size-5 text-primary" />
        Stok tercatat otomatis
      </div>
    </div>
  );
};

export default ProductPreview;
