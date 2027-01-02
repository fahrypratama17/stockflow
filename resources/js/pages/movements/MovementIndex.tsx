import MovementFilters from "@/components/movement-filter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDate } from "@/hooks/use-format-date";
import { MovementProps } from "@/types/movement";
import { Form, Head, Link } from "@inertiajs/react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  ClipboardCheck,
  History,
} from "lucide-react";

const MovementIndex = ({
  movements,
  products,
  filters,
  filterError,
}: MovementProps) => {
  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <>
      <Head title="Riwayat Transaksi" />

      <main className="mx-auto w-full flex-1 space-y-6 px-4 py-8 md:px-8">
        <header>
          <h1 className="mt-2 text-3xl font-bold">Riwayat transaksi</h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Lihat seluruh perubahan stok yang telah dicatat
          </p>
        </header>

        <section className="rounded-xl border bg-card p-4 shadow-md md:p-6">
          <MovementFilters
            products={products}
            filters={filters}
            hasFilters={hasFilters}
          />

          {filterError && (
            <p
              role="alert"
              className="mb-5 rounded-lg bg-stock-low-bg p-4 text-sm text-stock-low-text"
            >
              {filterError}
            </p>
          )}

          {movements.data.length === 0 ? (
            <div className="py-14 text-center">
              <History className="mx-auto size-10 text-muted-foreground" />

              <h2 className="mt-4 font-semibold">Belum ada transaksi</h2>

              <p className="mt-2 text-sm text-muted-foreground">
                {hasFilters
                  ? "Tidak ada transaksi yang sesuai dengan filter"
                  : "Transaksi stok dan opname akan muncul disini."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-190 text-left text-sm">
                <thead className="border-b text-muted-foreground">
                  <tr>
                    <th className="pb-3 font-medium">Tanggal</th>
                    <th className="pb-3 font-medium">Produk</th>
                    <th className="pb-3 font-medium">Jenis</th>
                    <th className="pb-3 text-right font-medium">Jumlah</th>
                    <th className="pb-3 text-right font-medium">Stok Akhir</th>
                    <th className="pb-3 pl-5 font-medium">Catatan</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {movements.data.map((movement) => {
                    const isOpname = movement.type === "adj";
                    const isIncoming = movement.type === "in";
                    const difference =
                      movement.stock_after - movement.stock_before;

                    return (
                      <tr key={movement.id}>
                        <td className="whitespace-nowrap py-4 pr-4">
                          <time dateTime={movement.created_at}>
                            {formatDate(movement.created_at)}
                          </time>
                        </td>

                        <td className="py-4 pr-4">
                          <p className="font-medium">
                            {movement.product?.name ?? "Produk tidak tersedia"}
                          </p>

                          <p className="font-mono text-xs text-muted-foreground">
                            {movement.product?.sku ?? "—"}
                          </p>
                        </td>

                        <td className="py-4 pr-4">
                          <span className="inline-flex items-center gap-1.5">
                            {isOpname ? (
                              <ClipboardCheck className="size-4 text-primary" />
                            ) : isIncoming ? (
                              <ArrowDownLeft className="size-4 text-stock-safe-text" />
                            ) : (
                              <ArrowUpRight className="size-4 text-stock-low-text" />
                            )}

                            {isOpname
                              ? "Opname"
                              : isIncoming
                                ? "Masuk"
                                : "Keluar"}
                          </span>
                        </td>

                        <td className="py-4 pr-4 text-right font-semibold tabular-nums">
                          {difference > 0 ? "+" : ""}
                          {difference}
                        </td>

                        <td className="py-4 pr-4 text-right tabular-nums">
                          {movement.stock_after} {movement.product?.unit ?? ""}
                        </td>

                        <td className="py-4 pl-5 text-muted-foreground">
                          {movement.note || "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {movements.last_page > 1 && (
            <div className="mt-6 flex items-center justify-between border-t pt-5 text-sm">
              <span className="text-muted-foreground">
                Halaman {movements.current_page} dari {movements.last_page}
              </span>

              <div className="flex gap-4">
                {movements.prev_page_url && (
                  <Link href={movements.prev_page_url}>Sebelumnya</Link>
                )}

                {movements.next_page_url && (
                  <Link href={movements.next_page_url}>Berikutnya</Link>
                )}
              </div>
            </div>
          )}
        </section>
      </main>
    </>
  );
};

export default MovementIndex;
