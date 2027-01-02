import type { TableProps } from "@/types/movement";
import { History } from "lucide-react";
import MovementRow from "./movement-row";

export default function MovementTable({ movements, hasFilters }: TableProps) {
  if (movements.length === 0) {
    return (
      <div className="py-14 text-center">
        <History className="mx-auto size-10 text-muted-foreground" />
        <h2 className="mt-4 font-semibold">Belum ada transaksi</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {hasFilters
            ? "Tidak ada transaksi yang sesuai dengan filter"
            : "Transaksi stok dan opname akan muncul di sini."}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-190 text-left text-sm">
        <thead className="border-b text-muted-foreground">
          <tr>
            <th className="pb-3 font-medium">Tanggal</th>
            <th className="pb-3 font-medium">Produk</th>
            <th className="pb-3 font-medium">Jenis</th>
            <th className="pb-3 text-right font-medium">Jumlah</th>
            <th className="pb-3 text-right font-medium">Stok Akhir</th>
            <th className="pb-3 pl-5 font-medium">Catatan</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {movements.map((movement) => (
            <MovementRow key={movement.id} movement={movement} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
