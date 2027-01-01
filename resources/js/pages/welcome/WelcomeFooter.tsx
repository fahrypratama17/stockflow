import { ArrowUp } from "lucide-react";
import Brand from "./Brand";

const WelcomeFooter = ({ year }: { year: number }) => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex w-[95%] flex-col gap-5 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:px-8">
        <Brand />

        <p>© {year} StockFlow. Kelola stok dengan lebih jelas.</p>

        <a href="#top" className="font-medium hover:text-primary flex gap-3">
          Kembali ke atas <ArrowUp className="size-5" />
        </a>
      </div>
    </footer>
  );
};

export default WelcomeFooter;
