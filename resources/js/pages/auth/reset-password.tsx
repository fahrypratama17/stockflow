import { Form, Head } from "@inertiajs/react";
import InputError from "@/components/input-error";
import PasswordInput from "@/components/password-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { request, update } from "@/routes/password";
import { ResetProps } from "@/types";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { email } from "../../routes/password/index";
import TextLink from "@/components/text-link";

export default function ResetPassword({
  token,
  email,
  passwordRules,
}: ResetProps) {
  return (
    <>
      <Head title="Buat kata sandi baru" />

      <div className="space-y-6">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-accent text-primary">
          <LockKeyhole className="size-7" />
        </div>

        <Form
          {...update.form()}
          transform={(data) => ({ ...data, token, email })}
          resetOnSuccess={["password", "password_confirmation"]}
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
                  value={email}
                  className="h-11 rounded-xl bg-secondary text-muted-foreground"
                  readOnly
                />
                <InputError message={errors.email} />
              </div>

              {errors.email && (
                <p className="text-sm leading-6 text-muted-foreground">
                  Jika tautan sudah kadaluwarsa atau pernah digunakan,{" "}
                  <TextLink
                    href={request()}
                    className="font-semibold text-primary"
                  >
                    minta tautan baru
                  </TextLink>
                  .
                </p>
              )}

              <div className="grid gap-3">
                <Label htmlFor="password">Kata sandi baru</Label>
                <PasswordInput
                  id="password"
                  name="password"
                  autoComplete="new-password"
                  className="h-11 rounded-xl bg-card"
                  autoFocus
                  required
                  placeholder="Buat kata sandi baru"
                  passwordrules={passwordRules}
                />
                <InputError message={errors.password} />
              </div>

              <div className="grid gap-3">
                <Label htmlFor="password_confirmation">
                  Konfirmasi kata sandi baru
                </Label>
                <PasswordInput
                  id="password_confirmation"
                  name="password_confirmation"
                  autoComplete="new-password"
                  className="h-11 rounded-xl bg-card"
                  placeholder="Konfirmasi kata sandi baru"
                  passwordrules={passwordRules}
                  required
                />
                <InputError message={errors.password_confirmation} />
              </div>

              <Button
                type="submit"
                className="h-11 w-full rounded-xl cursor-pointer"
                disabled={processing}
                data-test="reset-password-button"
              >
                {processing ? (
                  <>
                    <Spinner /> Menyimpan...
                  </>
                ) : (
                  <>
                    Simpan kata sandi baru <ArrowRight className="size-4" />
                  </>
                )}
              </Button>
            </>
          )}
        </Form>
      </div>
    </>
  );
}

ResetPassword.layout = {
  title: "Buat kata sandi baru",
  description: "Gunakan kata sandi baru untuk masuk kembali ke StockFlow",
};
