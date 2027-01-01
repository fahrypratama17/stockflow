import { Form, Head } from "@inertiajs/react";
import { ArrowLeft, ArrowRight, LoaderCircle, Mail } from "lucide-react";
import InputError from "@/components/input-error";
import TextLink from "@/components/text-link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { login } from "@/routes";
import { email } from "@/routes/password";
import { Spinner } from "@/components/ui/spinner";

export default function ForgotPassword({ status }: { status?: string }) {
  return (
    <>
      <Head title="Lupa kata sandi" />

      <div className="space-y-6">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-accent text-primary">
          <Mail className="size-7" />
        </div>

        {status && (
          <div
            role="status"
            className="rounded-xl border border-stock-safe-text/20 bg-stock-safe-bg p-4 text-sm text-stock-safe-text"
          >
            {status} Periksa juga folder spam jika email belum terlihat.
          </div>
        )}

        <Form {...email.form()} disableWhileProcessing className="space-y-5">
          {({ processing, errors }) => (
            <>
              <div className="grid gap-3">
                <Label htmlFor="email">Alamat email akun</Label>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  autoFocus
                  placeholder="nama@email.com"
                  className="h-11 rounded-xl bg-card"
                />

                <InputError message={errors.email} />
              </div>

              <p className="text-sm leading-6 text-muted-foreground">
                Kami akan mengirim tautan untuk membuat kata sandi baru ke
                alamat email akunmu.
              </p>

              <Button
                type="submit"
                className="h-11 w-full rounded-xl cursor-pointer"
                disabled={processing}
                data-test="email-password-reset-link-button"
              >
                {processing ? (
                  <>
                    <Spinner />
                    Mengirim tautan...
                  </>
                ) : (
                  <>
                    Kirim tautan reset
                    <ArrowRight className="size-4" />
                  </>
                )}
              </Button>
            </>
          )}
        </Form>

        <TextLink
          href={login()}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          <ArrowLeft className="size-4" />
          Kembali ke login
        </TextLink>
      </div>
    </>
  );
}

ForgotPassword.layout = {
  title: "Lupa kata sandi?",
  description: "Masukkan email yang kamu gunakan untuk mendaftar di StockFlow",
};
