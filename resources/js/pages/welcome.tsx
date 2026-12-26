import { dashboard, login, register } from "@/routes";
import { Head, Link, usePage } from "@inertiajs/react";
import { Boxes } from "lucide-react";

export default function Welcome() {
  const { auth } = usePage().props;

  return (
    <>
      <Head title="Welcome" />

      <div className="min-h-screen bg-background text-foreground">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <Boxes className="size-6" />
            <p>StockFlow</p>
          </div>

          <nav className="flex items-center gap-4 text-sm">
            {auth.user ? (
              <Link href={dashboard()}>Dashboard</Link>
            ) : (
              <>
                <Link href={login()}>Masuk</Link>
                <Link
                  href={register()}
                  className="rounded-lg bg-primary px-4 py-2 text-primary-foreground"
                >
                  Daftar
                </Link>
              </>
            )}
          </nav>
        </header>
      </div>
    </>
  );
}
