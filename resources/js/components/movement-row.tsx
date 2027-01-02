import { formatDate } from "@/hooks/use-format-date";
import type { Movement } from "@/types/movement";
import { ArrowDownLeft, ArrowUpRight, ClipboardCheck } from "lucide-react";

function MovementRow({ movement }: { movement: Movement }) {
  const isOpname = movement.type === "adj";
  const isIncoming = movement.type === "in";
  const difference = movement.stock_after - movement.stock_before;

  return (
    <tr>
      <td className="whitespace-nowrap py-4 pr-4">
        <time dateTime={movement.created_at}>
          {formatDate(movement.created_at)}
        </time>
      </td>

      <td className="py-4 pr-4">
        <p className="font-medium">
          {movement.product?.name ?? "Produk tidak tersedia"}
        </p>
        <p className="font-mono text-xs text-muted-foreground">
          {movement.product?.sku ?? "—"}
        </p>
      </td>

      <td className="py-4 pr-4">
        <span className="inline-flex items-center gap-1.5">
          {isOpname ? (
            <ClipboardCheck className="size-4 text-primary" />
          ) : isIncoming ? (
            <ArrowDownLeft className="size-4 text-stock-safe-text" />
          ) : (
            <ArrowUpRight className="size-4 text-stock-low-text" />
          )}
          {isOpname ? "Opname" : isIncoming ? "Masuk" : "Keluar"}
        </span>
      </td>

      <td className="py-4 pr-4 text-right font-semibold tabular-nums">
        {difference > 0 ? "+" : ""}
        {difference}
      </td>

      <td className="py-4 pr-4 text-right tabular-nums">
        {movement.stock_after} {movement.product?.unit ?? ""}
      </td>

      <td className="py-4 pl-5 text-muted-foreground">
        {movement.note || "—"}
      </td>
    </tr>
  );
}

export default MovementRow;
