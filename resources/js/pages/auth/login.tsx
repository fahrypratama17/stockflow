import { Form, Head } from "@inertiajs/react";
import InputError from "@/components/input-error";
import PasswordInput from "@/components/password-input";
import TextLink from "@/components/text-link";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { register } from "@/routes";
import { store } from "@/routes/login";
import { request } from "@/routes/password";
import PasskeyVerify from "@/components/passkey-verify";
import { LoginProps } from "@/types";
import { ArrowRight } from "lucide-react";

export default function Login({ status, canResetPassword }: LoginProps) {
  return (
    <>
      <Head title="Masuk" />

      {status && (
        <div
          role="status"
          className="mb-6 rounded-xl border border-stock-safe-text/20 bg-stock-safe-bg p-4 text-sm text-stock-safe-text"
        >
          {status}
        </div>
      )}

      <PasskeyVerify
        label="Masuk dengan passkey"
        loadingLabel="Memverifikasi..."
        separator="Atau masuk dengan email"
      />

      <Form
        {...store.form()}
        resetOnSuccess={["password"]}
        disableWhileProcessing
        className="space-y-5"
      >
        {({ processing, errors }) => (
          <>
            <div className="grid gap-3">
              <Label htmlFor="email">Alamat email</Label>
              <Input
                id="email"
                type="email"
                name="email"
                required
                autoFocus
                autoComplete="email"
                placeholder="nama@email.com"
                className="h-11 rounded-xl bg-card"
              />
              <InputError message={errors.email} />
            </div>

            <div className="grid gap-3">
              <div className="flex items-center justify-between gap-3">
                <Label htmlFor="password">kata sandi</Label>

                {canResetPassword && (
                  <TextLink
                    href={request()}
                    className="text-sm font-medium text-primary"
                  >
                    Lupa kata sandi?
                  </TextLink>
                )}
              </div>

              <PasswordInput
                id="password"
                name="password"
                required
                autoComplete="current-password"
                placeholder="Masukkan kata sandi"
                className="h-11 rounded-xl bg-card"
              />
              <InputError message={errors.password} />
            </div>

            <div className="flex items-center gap-3">
              <Checkbox id="remember" name="remember" value="1" />

              <Label
                htmlFor="remember"
                className="cursor-pointer text-sm font-normal text-muted-foreground"
              >
                Ingat saya
              </Label>
            </div>

            <Button
              type="submit"
              className="h-11 w-full cursor-pointer rounded-xl text-sm font-semibold"
              disabled={processing}
              data-test="login-button"
            >
              {processing ? (
                <>
                  <Spinner /> Memproses...
                </>
              ) : (
                <>
                  Masuk ke StockFlow <ArrowRight className="size-4" />
                </>
              )}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Belum punya akun?{" "}
              <TextLink
                href={register()}
                className="font-semibold text-primary"
              >
                Daftar Sekarang
              </TextLink>
            </p>
          </>
        )}
      </Form>
    </>
  );
}

Login.layout = {
  title: "Selamat datang kembali",
  description: "Masuk untuk melanjutkan pengelolaan stok di StockFlow",
};
