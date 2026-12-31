import { benefits } from '@/data/welcome';

const BenefitSection = () => {
  return (
    <section id="benefits" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div data-reveal className="mb-12">
          <h2
            id="benefits-title"
            className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Fitur penting, tanpa alur yang rumit
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
          {benefits.map((benefit) => (
            <article
              key={benefit.title}
              data-reveal
              className={`group relative isolate flex flex-col overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-10 transition-colors duration-500 hover:border-primary/40 ${benefit.className}`}
            >
              <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-primary/5 blur-3xl" />

              <div className="relative flex flex-1 items-center justify-center pb-8">
                <img
                  src={benefit.image}
                  alt={benefit.image}
                  draggable={false}
                  loading="lazy"
                  className={`w-full select-none object-contain transition-transform duration-700 ease-out motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:scale-105 ${benefit.imageClassName}`}
                />
              </div>

              <div className="relative mt-auto">
                <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {benefit.title}
                </h3>

                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitSection;
