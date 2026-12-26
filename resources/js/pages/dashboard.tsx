import { Head } from "@inertiajs/react";
import { dashboard } from "@/routes";
import {
  ArrowLeftRight,
  Boxes,
  PackageSearch,
  TriangleAlert,
} from "lucide-react";

const summaryCards = [
  {
    label: "Total produk",
    icon: Boxes,
  },
  {
    label: "Stok menipis",
    icon: TriangleAlert,
  },
  {
    label: "Transaksi",
    icon: ArrowLeftRight,
  },
];

export default function Dashboard() {
  return (
    <>
      <Head title="Dashboard" />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-8 px-4 py-8 md:px-8">
        <header>
          <p className="text-sm font-medium text-primary">INVENTORY OVERVIEW</p>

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

                <p className="mt-5 text-3xl font-bold tabular-nums">—</p>

                <p className="mt-1 text-xs text-muted-foreground">
                  Belum ada data
                </p>
              </article>
            );
          })}
        </section>

        <section className="rounded-xl border bg-card px-6 py-16 text-center shadow-sm">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-secondary text-primary">
            <PackageSearch className="size-7" />
          </div>

          <h2 className="mt-5 text-lg font-semibold">
            Inventaris masih kosong
          </h2>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
            Produk dan aktivitas stok akan tampil di sini setelah data
            inventaris ditambahkan.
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
