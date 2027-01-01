import { Form, Head } from "@inertiajs/react";
import TextLink from "@/components/text-link";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { logout } from "@/routes";
import { send } from "@/routes/verification";
import { MailCheck } from "lucide-react";

export default function VerifyEmail({ status }: { status?: string }) {
  return (
    <>
      <Head title="Verifikasi email" />

      <div className="mb-6 flex items-start gap-3 rounded-xl border border-border bg-accent/60 p-4">
        <MailCheck className="mt-0.5 size-5 shrink-0 text-primary" />
        <p className="text-sm text-accent-foreground">
          Buka tautan verifikasi yang dikirim ke email kamu. Setelah
          terverifikasi, dashboard StockFlow dapat digunakan.
        </p>
      </div>

      {status === "verification-link-sent" && (
        <p
          role="status"
          className="mb-5 rounded-xl bg-stock-safe-bg p-4 text-sm text-stock-safe-text"
        >
          Tautan verifikasi baru berhasil dikirim.
        </p>
      )}

      <Form {...send.form()} className="space-y-5">
        {({ processing }) => (
          <>
            <Button
              type="submit"
              disabled={processing}
              className="h-11 w-full rounded-xl"
            >
              {processing && <Spinner />}
              Kirim ulang email verifkasi
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              <TextLink href={logout()} className="font-semibold text-primary">
                Keluar
              </TextLink>
            </p>
          </>
        )}
      </Form>
    </>
  );
}

VerifyEmail.layout = {
  title: "Verifikasi email kamu",
  description: "Satu langkah lagi sebelum mulai menggunakan StockFlow",
};
