export type Product = {
  id: number;
  sku: string;
  name: string;
  unit: string;
  stock_qty: number;
  min_stock: number;
};

export type PaginatedProducts = {
  data: Product[];
  current_page: number;
  last_page: number;
  total: number;
  prev_page_url: string | null;
  next_page_url: string | null;
};

export type ProductProps = {
  products: PaginatedProducts;
  filters: {
    search: string;
  };
};

export type ProductFormProps = {
  id: number;
  sku: string;
  name: string;
  unit: string;
  min_stock: number;
};

export type FormProduct = {
  id: number;
  name: string;
  sku: string;
  unit: string;
  stock_qty: number;
};

export type StockFormData = {
  type: "in" | "out";
  quantity: string;
  note: string;
};
