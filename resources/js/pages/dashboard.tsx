import { Head } from "@inertiajs/react";
import { dashboard } from "@/routes";
import { PackageSearch } from "lucide-react";

export default function Dashboard() {
  return (
    <>
      <Head title="Dashboard" />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 p-6 lg:p-10">
        <header>
          <p className="text-sm text-muted-foreground">StockFlow / Overview</p>

          <h1 className="mt-2 text-3xl font-semibold">Ringkasan Inventaris</h1>

          <p className="mt-2 text-muted-foreground">
            Pantau produk dan pergerakan stok dari satu tempat.
          </p>
        </header>

        <section className="flex min-h-72 flex-col items-center justify-center rounded-xl border border-dashed bg-card p-8 text-center">
          <PackageSearch className="mb-4 size-10 text-muted-foreground" />

          <h2 className="text-lg font-semibold">Belum ada produk</h2>

          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Ringkasan stok akan muncul setelah produk pertama ditambahkan.
          </p>
        </section>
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
