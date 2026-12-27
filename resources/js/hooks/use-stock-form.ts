import type { FormProduct, StockFormData } from "@/types/product";
import { useForm } from "@inertiajs/react";
import type { FormEvent } from "react";

export function useStockForm(product: FormProduct) {
  const form = useForm<StockFormData>({
    type: "in",
    quantity: "",
    note: "",
  });

  const quantity = Number(form.data.quantity);
  const validQuantity =
    form.data.quantity !== "" && Number.isInteger(quantity) && quantity > 0;

  const estimatedStock = validQuantity
    ? product.stock_qty + (form.data.type === "in" ? quantity : -quantity)
    : null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    form.post(`/products/${product.id}/movements`);
  }

  return {
    ...form,
    validQuantity,
    estimatedStock,
    handleSubmit,
  };
}
