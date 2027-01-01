import { Form, Head, Link, usePage } from "@inertiajs/react";
import TextLink from "@/components/text-link";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { logout } from "@/routes";
import { send } from "@/routes/verification";
import { ArrowRight, MailCheck, RefreshCcw } from "lucide-react";
import { VerifyProps } from "@/types";

export default function VerifyEmail({ status }: VerifyProps) {
  const { auth } = usePage().props;

  return (
    <>
      <Head title="Verifikasi email" />

      <div className="space-y-6">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-accent text-primary">
          <MailCheck className="size-7" />
        </div>
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase text-primary">
            Satu langkah lagi
          </p>

          <p className="text-2xl font-bold">Cek inbox email kamu</p>

          <p className="text-muted-foreground">
            Kami mengirim tautan verifikasi ke:
          </p>

          <p className="break-all rounded-xl border border-border bg-card px-4 py-3 font-semibold">
            {auth.user.email}
          </p>

          <p className="text-sm text-muted-foreground">
            Buka email dari StockFlow, lalu klik tombol{" "}
            <strong>Verifikasi email</strong>. Setelah itu kamu bisa menggunakan
            dashboard.
          </p>
        </div>

        {status === "verification-link-sent" && (
          <div
            role="status"
            className="rounded-xl border border-stock-safe-text/20 bg-stock-safe-bg p-4 text-sm text-stock-safe-text"
          >
            Tautan verifikasi baru berhasil dikirim. Cek inbox atau folder spam
            kamu.
          </div>
        )}

        <Form {...send.form()} className="space-y-5">
          {({ processing, errors }) => (
            <>
              {Object.values(errors).length > 0 && (
                <p
                  role="alert"
                  className="rounded-xl bg-stock-out-bg p-4 text-sm text-stock-out-text"
                >
                  {Object.values(errors)[0]}
                </p>
              )}

              <Button
                type="submit"
                disabled={processing}
                className="h-11 w-full rounded-xl"
              >
                {processing ? <Spinner /> : <RefreshCcw className="size-4" />}
                Kirim ulang email verifkasi
              </Button>
            </>
          )}
        </Form>

        <div className="rounded-xl bg-secondary p-4 text-sm leading-6 text-muted-foreground">
          Belum terlihat? Periksa folder <strong>Spam</strong> dan pastikan
          alamat email yang kamu daftarkan sudah benar.
        </div>

        <Link
          href={logout()}
          as="button"
          type="button"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          Keluar dan gunakan akun lain
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}

VerifyEmail.layout = {
  title: "Verifikasi email kamu",
  description: "Satu langkah lagi sebelum mulai menggunakan StockFlow",
};
