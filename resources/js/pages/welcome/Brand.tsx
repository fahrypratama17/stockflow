import { Boxes } from "lucide-react";

const Brand = () => {
  return (
    <a
      href="#top"
      className="inline-flex items-center gap-3 text-lg font-bold tracking-tight"
    >
      <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Boxes className="size-5" />
      </span>
      StockFlow
    </a>
  );
};

export default Brand;
