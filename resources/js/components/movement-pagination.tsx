import { PaginationProps } from "@/types/movement";
import { Link } from "@inertiajs/react";

const MovementPagination = ({ movements }: PaginationProps) => {
  if (movements.last_page <= 1) return null;

  return (
    <div className="mt-6 flex items-center justify-between border-t pt-5 text-sm">
      <span className="text-muted-foreground">
        Halaman {movements.current_page} dari {movements.last_page}
      </span>

      <div className="flex gap-4">
        {movements.prev_page_url && (
          <Link href={movements.prev_page_url}>Sebelumnya</Link>
        )}
        {movements.next_page_url && (
          <Link href={movements.next_page_url}>Berikutnya</Link>
        )}
      </div>
    </div>
  );
};

export default MovementPagination;
