import { NavigationProps } from "@/types/welcome";
import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";

const CTASection = ({ navigation }: NavigationProps) => {
  return (
    <section id="start" className="px-5 pb-24 pt-12 md:px-8">
      <div
        data-reveal
        className="relative isolate mx-auto w-[95%] overflow-hidden rounded-4xl border border-primary/25 bg-card px-7 py-20 text-center sm:px-12 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(
                to right,
                var(--primary) 1px,
                transparent 1px
              ),
              linear-gradient(
                to bottom,
                var(--primary) 1px,
                transparent 1px
              )
            `,
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse at center, black, transparent 80%)",
          }}
        />

        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,var(--primary),transparent_70%)] opacity-15" />

        <div className="pointer-events-none absolute -bottom-96 left-1/2 -z-10 size-175 -translate-x-1/2 rounded-full border border-primary/10" />

        <div className="pointer-events-none absolute -bottom-112 left-1/2 -z-10 size-212.5 -translate-x-1/2 rounded-full border border-primary/10" />

        <h2
          id="cta-title"
          className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
        >
          Stok lebih tertata.
          <span className="block text-primary">Bisnis lebih terkendali.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Kelola produk dan setiap perubahan stok dalam satu alur yang
          sederhana, terstruktur, dan mudah digunakan.
        </p>

        <Link
          href={navigation.primaryHref}
          className="group mt-10 inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-7 py-4 font-semibold text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 motion-safe:hover:-translate-y-1"
        >
          {navigation.primaryLabel}

          <ArrowRight className="size-5 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
