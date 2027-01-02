import { StockOpnameFormData } from "@/types/opname";
import { FormProduct } from "@/types/product";
import { useForm } from "@inertiajs/react";
import { FormEvent } from "react";

export function useStockOpname(product: FormProduct) {
  const form = useForm<StockOpnameFormData>({
    physical_qty: "",
    expected_stock: product.stock_qty,
    reason: "",
  });

  const physicalQty = Number(form.data.physical_qty);

  const validCount =
    form.data.physical_qty !== "" &&
    Number.isInteger(physicalQty) &&
    physicalQty >= 0 &&
    physicalQty <= 2_147_483_647;

  const difference = validCount ? physicalQty - product.stock_qty : null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    form.post(`/products/${product.id}/opname`);
  }

  return {
    ...form,
    validCount,
    difference,
    handleSubmit,
  };
}
