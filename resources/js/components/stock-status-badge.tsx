type StockStatusBadgeProps = {
  stock: number;
  minimumStock: number;
};

const StockStatusBadge = ({ stock, minimumStock }: StockStatusBadgeProps) => {
  const status =
    stock === 0
      ? {
          label: "Stok habis",
          className: "bg-stock-out-bg text-stock-out-text",
        }
      : stock <= minimumStock
        ? {
            label: "Stok menipis",
            className: "bg-stock-low-bg text-stock-low-text",
          }
        : {
            label: "Stok aman",
            className: "bg-stock-safe-bg text-stock-safe-text",
          };

  return (
    <p
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${status.className}`}
    >
      {status.label}
    </p>
  );
};

export default StockStatusBadge;
