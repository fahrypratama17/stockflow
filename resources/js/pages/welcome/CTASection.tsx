import { NavigationProps } from "@/types/welcome";
import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";

const CTASection = ({ navigation }: NavigationProps) => {
  return (
    <section id="start" className="px-5 pb-24 md:px-8">
      <div className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-16 size-80 rounded-full bg-white/10 blur-3xl" />

      <div
        data-reveal
        className="relative mx-auto max-w-7xl overflow-hidden rounded-4xl bg-primary px-7 py-16 text-center text-primary-foreground sm:px-12"
      >
        <p className="text-sm font-bold uppercase tracking-[0.2em] opacity-80">
          Mulai sekarang
        </p>

        <h2
          id="cta-title"
          className="mx-auto mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl"
        >
          Siap membuat stok lebih tertata?
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-7 opacity-90">
          Mulai dari daftar produk, lalu catat setiap perubahan stok dalam satu
          alur yang jelas.
        </p>

        <Link
          href={navigation.primaryHref}
          className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-teal-900 transition-transform hover:-translate-y-1"
        >
          {navigation.primaryLabel}
          <ArrowRight className="size-5" />
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
