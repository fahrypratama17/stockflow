export type Summary = {
  totalProducts: number;
  lowStockProducts: number;
  totalTransactions: number;
};

export type LowStockProduct = {
  id: number;
  name: string;
  sku: string;
  unit: string;
  stock_qty: number;
  min_stock: number;
};

export type RecentMovement = {
  id: number;
  type: "in" | "out" | "adj";
  quantity: number;
  stock_before: number;
  stock_after: number;
  created_at: string;
  product: {
    name: string;
    unit: string;
  } | null;
};

export type DashboardProps = {
  summary: Summary;
  lowStockProducts: LowStockProduct[];
  recentMovements: RecentMovement[];
};
