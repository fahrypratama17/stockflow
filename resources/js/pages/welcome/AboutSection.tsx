import { Check } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="border-y border-border bg-card py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        <div data-reveal>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Tentang StockFlow
          </p>

          <h2
            id="about-title"
            className="mt-4 max-w-xl text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Ketahui perubahan stok tanpa menebak-nebak.
          </h2>

          <p className="mt-6 max-w-xl text-4xl font-bold tracking-tight sm:text-5xl">
            StockFlow membantu kamu mengelola daftar produk dan mencatat setiap
            pergerakan stok. Saat barang masuk atau keluar, jumlah terbaru dan
            riwayat transaksinya tersimpan bersama.
          </p>
        </div>

        <div data-reveal>
          <div
            data-about-visual
            className="rounded-4xl border border-border bg-background p-6 shadow-xl shadow-primary/5 sm:p-8"
          >
            <p className="text-sm font-semibold text-muted-foreground">
              Alur kerja sederhana
            </p>

            <div className="mt-7 space-y-5">
              {[
                ["01", "Tambahkan produk", "Simpan identitas dan batas stok."],
                ["02", "Catat transaksi", "Pilih stok masuk atau keluar."],
                ["03", "Pantau hasil", "Lihat stok terbaru dan riwayatnya."],
              ].map(([number, title, desc]) => (
                <div key={number} className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-sm font-bold text-accent-foreground">
                    {number}
                  </span>

                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-2 rounded-xl bg-stock-safe-bg p-4 text-sm font-semibold text-stock-safe-text">
              <Check className="size-5" />
              Perubahan stok tersimpan dalam riwayat
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
