import { Link } from "@inertiajs/react";
import { home } from "@/routes";
import type { AuthLayoutProps } from "@/types";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function AuthSimpleLayout({
  children,
  title,
  description,
}: AuthLayoutProps) {
  return (
    <div className="grid min-h-svh bg-background text-foreground lg:grid-cols-2">
      <aside className="relative hidden min-h-svh overflow-hidden bg-primary/50 lg:flex">
        <img
          src="/images/hero.webp"
          alt="background"
          className="absolute inset-0 size-full object-cover opacity-50"
        />

        <div className="relative z-10 flex w-full flex-col justify-between p-10 text-white xl:p-14">
          <div className="flex gap-2">
            <img src="/images/logo.webp" className="size-12" />
            <p className="inline-flex w-fit items-center gap-3 text-xl font-bold">
              StockFlow
            </p>
          </div>

          <div className="max-w-xl">
            <h2 className="mt-7 text-4xl font-bold xl:text-5xl">
              Stok tertata
              <br /> Bisnis lebih tenang
            </h2>

            <p className="mt-5 max-w-md text-base leading-7 text-white/80">
              Kelola produk, catat stok masuk dan keluar, serta pantau perubahan
              inventaris dengan lebih jelas.
            </p>
          </div>
          <Link
            href={home()}
            className="inline-flex w-fit items-center gap-2 text-sm font-medium text-white/80 hover:text-white"
          >
            Lihat halaman utama
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </aside>

      <main className="flex min-h-svh items-center justify-center px-5 py-10 sm:px-8 lg:px-12">
        <div className="w-full max-w-md">
          <Link
            href={home()}
            className="mb-12 inline-flex items-center gap-3 text-xl font-bold lg:hidden"
          >
            <img
              src="/images/logo.webp"
              alt=""
              className="size-11 object-contain"
            />
            StockFlow
          </Link>

          <div className="mb-9">
            <h1 className="mt-3 text-3xl font-bold">{title}</h1>

            <p className="mt-3 text-muted-foreground">{description}</p>
          </div>

          {children}
        </div>
      </main>
    </div>
  );
}
