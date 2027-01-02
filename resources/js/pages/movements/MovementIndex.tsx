import MovementFilters from "@/components/movement-filter";
import MovementTable from "@/components/movement-table";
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

          <MovementTable movements={movements.data} hasFilters={hasFilters} />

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
