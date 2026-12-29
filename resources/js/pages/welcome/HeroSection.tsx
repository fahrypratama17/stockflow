import { NavigationProps } from "@/types/welcome";
import { Link } from "@inertiajs/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import ProductPreview from "./ProductPreview";

const HeroSection = ({ navigation }: NavigationProps) => {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-32 top-8 size-128 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 size-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:px-8 lg:grid-cols-2 lg:gap-10 lg:py-32">
        <div className="relative z-10">
          <div
            data-hero
            className="inline-flex items-center gap-2 rounded-xl border border-primary/20 bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground"
          >
            <span className="size-2 rounded-full bg-primary">
              Inventaris yang lebih mudah dipantau
            </span>

            <h1
              id="hero-title"
              data-hero
              className="mt-7 max-w-2xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl"
            >
              Stok tertata.
              <br />
              <span className="text-primary">Bisnis lebih tenang.</span>
            </h1>

            <p
              data-hero
              className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg"
            >
              Kelola produk, catat stok masuk dan keluar, serta pantau produk
              yang mulai menipis dari satu tempat.
            </p>

            <div data-hero className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href={navigation.primaryHref}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:-translate-y-1"
              >
                {navigation.primaryLabel}
                <ArrowRight className="size-5" />
              </Link>

              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 font-semibold transition-colors hover:bg-secondary"
              >
                Kenali StockFlow
                <ArrowDown className="size-4" />
              </a>
            </div>

            <p data-hero className="mt-7 text-sm text-muted-foreground">
              Dibuat untuk membantu pencatatan inventaris sehari-hari.
            </p>
          </div>

          <ProductPreview />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
