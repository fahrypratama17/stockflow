import {
  ArrowLeftRight,
  ChartNoAxesCombined,
  Check,
  PackagePlus,
  Workflow,
} from "lucide-react";

const steps = [
  {
    id: "01",
    icon: PackagePlus,
    title: "Tambahkan produk",
    description:
      "Daftarkan produk, lengkapi identitas barang, dan tentukan batas minimum persediaan.",
  },
  {
    id: "02",
    icon: ArrowLeftRight,
    title: "Catat pergerakan stok",
    description:
      "Catat barang masuk dan keluar dengan jumlah persediaan yang diperbarui secara otomatis.",
  },
  {
    id: "03",
    icon: ChartNoAxesCombined,
    title: "Pantau persediaan",
    description:
      "Lihat kondisi stok terkini dan telusuri setiap perubahan melalui riwayat transaksi.",
  },
];

const AboutSection = () => {
  return (
    <section
      id="about"
      className="border-y border-border bg-card py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div data-reveal className="mx-auto max-w-3xl text-center flex flex-col gap-8">
          <h2
            id="about-title"
            className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Kelola Stok dalam 3 langkah
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Pengelolaan persediaan yang sederhana, tersturktur, dan mudah
            dipantau
          </p>
        </div>

        <ol className="mt-16 grid gap-14 md:mt-24 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <li
                key={step.id}
                data-reveal
                className="relative flex flex-col items-center text-center"
              >
                {index < steps.length - 1 && (
                  <svg
                    viewBox="0 0 200 40"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute top-10 left-[calc(50%+3.75rem)] hidden h-8 w-[calc(100%-5.5rem)] text-primary/40 md:block"
                  >
                    <path
                      d="M 0 20 C 65 -5, 135 45, 200 20"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeDasharray="5 6"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                )}

                <div className="relative z-10 flex size-28 items-center justify-center rounded-full border border-dashed border-primary/50 bg-primary/5">
                  <Icon
                    className="size-10 text-primary"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-8 max-w-xs">
                  <h3 className="text-xl font-semibold tracking-tight">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default AboutSection;
