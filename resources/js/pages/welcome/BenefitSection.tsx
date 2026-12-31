import { ArrowDownUp, Boxes, ShieldCheck } from "lucide-react";

const benefits = [
  {
    title: "Produk lebih tertata.",
    description:
      "Kelola seluruh informasi produk dalam satu tempat. Temukan barang lebih mudah tanpa pencatatan yang berantakan.",
    icon: Boxes,
    className: "lg:col-span-3 lg:row-span-2 min-h-[420px]",
    iconClassName: "size-48 sm:size-64",
  },
  {
    title: "Setiap perubahan tercatat.",
    description:
      "Ketahui setiap pergerakan barang masuk dan keluar tanpa kehilangan jejak transaksi.",
    icon: ArrowDownUp,
    className: "lg:col-span-2 min-h-[240px]",
    iconClassName: "size-32 sm:size-40",
  },
  {
    title: "Cegah stok minus.",
    description:
      "Kurangi kesalahan pencatatan dengan validasi stok otomatis sebelum transaksi disimpan.",
    icon: ShieldCheck,
    className: "lg:col-span-2 min-h-[240px] bg-primary/5",
    iconClassName: "size-32 sm:size-40",
  },
];

const BenefitSection = () => {
  return (
    <section id="benefits" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div data-reveal className="mb-12">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Manfaat
          </p>

          <h2
            id="benefits-title"
            className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Fitur penting, tanpa alur yang rumit.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.title}
                data-reveal
                className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-3xl border border-border bg-card p-8 transition-colors duration-500 hover:border-primary/50 sm:p-10 ${benefit.className}`}
              >
                <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-primary/10 opacity-50 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                <Icon
                  strokeWidth={0.8}
                  className={`pointer-events-none absolute -right-4 -top-4 -z-10 rotate-12 text-primary/15 transition-all duration-700 group-hover:rotate-0 group-hover:scale-110 group-hover:text-primary/25 ${benefit.iconClassName}`}
                />

                <div className="relative">
                  <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={24} strokeWidth={1.8} />
                  </div>

                  <h3 className="max-w-md text-2xl font-bold tracking-tight sm:text-3xl">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BenefitSection;
