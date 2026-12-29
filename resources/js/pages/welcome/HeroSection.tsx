import { NavigationProps } from "@/types/welcome";
import { Link } from "@inertiajs/react";
import { ArrowDown, ArrowRight } from "lucide-react";

const HeroSection = ({ navigation }: NavigationProps) => {
  return (
    <section
      id="top"
      className="relative flex items-center bg-cover bg-center h-screen"
      style={{ backgroundImage: "url('/images/hero.webp')" }}
    >
      <div className="pointer-events-none absolute -right-32 top-8 size-128 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 size-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="mx-auto grid w-[90%] items-center gap-14 lg:grid-cols-2 lg:gap-10 ">
        <div className="relative z-10">
          <h1
            id="hero-title"
            data-hero
            className="max-w-2xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl"
          >
            Stok tertata
            <br />
            <span className="text-primary">Bisnis lebih tenang</span>
          </h1>

          <p
            data-hero
            className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg"
          >
            Kelola produk, catat stok masuk dan keluar, serta pantau produk yang
            mulai menipis dari satu tempat.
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
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
