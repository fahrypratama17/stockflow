export type Movement = {
  id: number;
  type: "in" | "out" | "adj";
  quantity: number;
  stock_before: number;
  stock_after: number;
  note: string | null;
  created_at: string;
  product: {
    name: string;
    sku: string;
    unit: string;
  } | null;
};

export type PaginatedMovements = {
  data: Movement[];
  current_page: number;
  last_page: number;
  prev_page_url: string | null;
  next_page_url: string | null;
};

export type MovementFilter = {
  product_id: string;
  type: "" | "in" | "out" | "adj";
  date_from: string;
  date_to: string;
};

export type FilterProduct = {
  id: number;
  name: string;
  sku: string;
  deleted_at: string | null;
};

export type MovementProps = {
  movements: PaginatedMovements;
  products: FilterProduct[];
  filters: MovementFilter;
  filterError: string | null;
};

export const filter = [
  { label: "Semua", type: "", href: "/movements" },
  { label: "Stok masuk", type: "in", href: "/movements?type=in" },
  { label: "Stok keluar", type: "out", href: "/movements?type=out" },
  { label: "Opname", type: "adj", href: "/movements?type=adj" },
];

export type FilterProps = {
  products: MovementProps["products"];
  filters: MovementProps["filters"];
  hasFilters: boolean;
};

export type TableProps = {
  movements: MovementProps["movements"]["data"];
  hasFilters: boolean;
};

export type PaginationProps = {
  movements: MovementProps["movements"];
};
