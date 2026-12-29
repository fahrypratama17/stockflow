import { Benefit } from "@/types/welcome";
import { ArrowDownUp, Boxes, ShieldCheck } from "lucide-react";

const benefitIcons = {
  boxes: Boxes,
  movement: ArrowDownUp,
  shield: ShieldCheck,
} as const;

const BenefitSection = ({ benefits }: { benefits: Benefit[] }) => {
  return (
    <section id="benefits" className="py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div data-reveal className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Manfaat
          </p>
          <h2
            id="benefits-title"
            className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Fitur penting, tanpa alur yang rumit.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefitIcons[benefit.icon];

            return (
              <article
                data-reveal
                key={benefit.title}
                className="rounded-3xl border border-border bg-card p-7 shadow-sm "
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="size-6" />
                </div>

                <h3 className="mt-6 text-xl font-bold">{benefit.title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BenefitSection;
