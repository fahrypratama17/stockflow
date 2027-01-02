import { Head, Link } from "@inertiajs/react";
import { dashboard } from "@/routes";
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  Boxes,
  TriangleAlert,
} from "lucide-react";
import { DashboardProps } from "@/types/dashboard";
import { dateFormatter, numberFormatter } from "@/hooks/use-dashboard";
import StockStatusBadge from "@/components/stock-status-badge";

export default function Dashboard({
  summary,
  lowStockProducts,
  recentMovements,
}: DashboardProps) {
  const summaryCards = [
    {
      label: "Total produk",
      value: summary.totalProducts,
      icon: Boxes,
    },
    {
      label: "Stok menipis",
      value: summary.lowStockProducts,
      icon: TriangleAlert,
    },
    {
      label: "Transaksi",
      value: summary.totalTransactions,
      icon: ArrowLeftRight,
    },
  ];
  return (
    <>
      <Head title="Dashboard" />

      <main className="mx-auto w-full flex-1 space-y-8 px-4 py-8 md:px-8">
        <header>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Dashboard</h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Pantau kondisi inventaris dan aktivitas stok dari satu tempat.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          {summaryCards.map((card) => {
            const Icon = card.icon;

            return (
              <article
                key={card.label}
                className="rounded-xl border bg-card p-5 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <p className="text-sm font-medium text-muted-foreground">
                    {card.label}
                  </p>

                  <span className="rounded-lg bg-secondary p-2 text-primary">
                    <Icon className="size-5" />
                  </span>
                </div>

                <p className="mt-5 text-3xl font-bold tabular-nums">
                  {numberFormatter.format(card.value)}
                </p>
              </article>
            );
          })}
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-xl border bg-card p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Perlu perhatian</h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  Produk dengan stok pada atau di bawah batas minimum.
                </p>
              </div>

              <p className="rounded-full bg-stock-low-bg px-3 py-1 text-xs font-semibold text-stock-low-text">
                {numberFormatter.format(summary.lowStockProducts)} produk
              </p>
            </div>

            {lowStockProducts.length === 0 ? (
              <div className="mt-6 rounded-xl bg-secondary px-5 py-8 text-center">
                <p className="font-medium">Stock dalam kondisi aman</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Belum ada produk yang mencapai batas minimum.
                </p>
              </div>
            ) : (
              <>
                <ul className="mt-5 divide-y divide-border">
                  {lowStockProducts.map((product) => (
                    <li
                      key={product.id}
                      className="flex flex-wrap items-center justify-between gap-4 py-4"
                    >
                      <div className="min-w-0">
                        <p className="font-medium">{product.name}</p>

                        <p className="mt-1 font-mono text-xs text-muted-foreground">
                          {product.sku}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <div className="text-right">
                          <p className="text-sm font-semibold tabular-nums">
                            {product.stock_qty} {product.unit}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Minimum: {product.min_stock} {product.unit}
                          </p>
                        </div>

                        <StockStatusBadge
                          stock={product.stock_qty}
                          minimumStock={product.min_stock}
                        />

                        <Link
                          href={`/products/${product.id}/stock`}
                          className="rounded-lg border border-border px-3 py-2 text-xs font-semibold text-primary hover:bg-accent"
                        >
                          Tambah stok
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>

                {summary.lowStockProducts > lowStockProducts.length && (
                  <p className="border-t pt-4 text-xs text-muted-foreground">
                    Menampilkan {lowStockProducts.length} dari{" "}
                    {numberFormatter.format(summary.lowStockProducts)} produk
                    yang perlu perhatian.
                  </p>
                )}
              </>
            )}
          </section>

          <section className="rounded-xl border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-semibold">Transaksi terbaru</h2>

              <Link
                href="/movements"
                className="text-sm font-medium text-primary hover:underline"
              >
                Lihat riwayat
              </Link>
            </div>

            {recentMovements.length === 0 ? (
              <p className="mt-6 text-sm text-muted-foreground">
                Belum ada transaksi stok.
              </p>
            ) : (
              <ul className="mt-5 divide-y">
                {recentMovements.map((movement) => {
                  const difference =
                    movement.stock_after - movement.stock_before;
                  const isOpname = movement.type === "adj";
                  const isIncoming = difference > 0;

                  return (
                    <li
                      key={movement.id}
                      className="flex items-center gap-3 py-4"
                    >
                      <span className="rounded-lg bg-secondary p-2">
                        {isIncoming ? (
                          <ArrowDownLeft className="size-4 text-stock-safe-text" />
                        ) : (
                          <ArrowUpRight className="size-4 text-stock-low-text" />
                        )}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          {movement.product?.name ?? "Produk tidak tersedia"}
                        </p>

                        <time
                          dateTime={movement.created_at}
                          className="text-xs text-muted-foreground"
                        >
                          {dateFormatter.format(new Date(movement.created_at))}
                        </time>
                      </div>

                      <span className="text-sm font-semibold tabular-nums">
                        {isOpname ? "Opname: " : ""}
                        {difference > 0 ? "+" : ""}
                        {numberFormatter.format(difference)}
                        {movement.product?.unit
                          ? ` ${movement.product.unit}`
                          : ""}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </main>
    </>
  );
}

Dashboard.layout = {
  breadcrumbs: [
    {
      title: "Dashboard",
      href: dashboard(),
    },
  ],
};
