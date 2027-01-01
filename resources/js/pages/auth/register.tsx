import { Form, Head } from "@inertiajs/react";
import InputError from "@/components/input-error";
import PasswordInput from "@/components/password-input";
import TextLink from "@/components/text-link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { login } from "@/routes";
import { store } from "@/routes/register";
import { ArrowRight } from "lucide-react";

type Props = {
  passwordRules: string;
};

export default function Register({ passwordRules }: Props) {
  return (
    <>
      <Head title="Register" />
      <Form
        {...store.form()}
        resetOnSuccess={["password", "password_confirmation"]}
        disableWhileProcessing
        className="space-y-5"
      >
        {({ processing, errors }) => (
          <>
            <div className="grid gap-3">
              <Label htmlFor="name">Nama lengkap</Label>
              <Input
                id="name"
                name="name"
                type="text"
                required
                autoFocus
                autoComplete="name"
                placeholder="Nama kamu"
                className="h-11 rounded-xl bg-card"
              />
              <InputError message={errors.name} className="mt-2" />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="email">Alamat email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="nama@email.com"
                className="h-11 rounded-xl bg-card"
              />
              <InputError message={errors.email} />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="password">Kata sandi</Label>
              <PasswordInput
                id="password"
                name="password"
                placeholder="Buat kata sandi"
                autoComplete="new-password"
                required
                passwordrules={passwordRules}
                className="h-11 rounded-xl bg-card"
              />
              <InputError message={errors.password} />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="password_confirmation">
                Konfirmasi kata sandi
              </Label>
              <PasswordInput
                id="password_confirmation"
                name="password_confirmation"
                placeholder="Ulangi kata sandi"
                autoComplete="new-password"
                required
                passwordrules={passwordRules}
                className="h-11 rounded-xl bg-card"
              />
              <InputError message={errors.password_confirmation} />
            </div>

            <Button
              type="submit"
              disabled={processing}
              className="h-11 w-full rounded-xl text-sm font-semibold cursor-pointer"
              data-test="register-user-button"
            >
              {processing ? (
                <>
                  {" "}
                  <Spinner /> Membuat akun...
                </>
              ) : (
                <>
                  Buat akun <ArrowRight className="size-4" />
                </>
              )}
            </Button>

            <div className="text-center text-sm text-muted-foreground">
              Sudah punya akun?{" "}
              <TextLink href={login()} className='font-semibold text-primary'>Masuk</TextLink>
            </div>
          </>
        )}
      </Form>
    </>
  );
}

Register.layout = {
  title: "Buat akun StockFlow",
  description: "Mulai kelola produk dan pantau perubahan stok dari satu tempat",
};
