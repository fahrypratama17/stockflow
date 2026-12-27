import InputError from "@/components/input-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ProductFormProps } from "@/types/product";
import { Form, Head, Link } from "@inertiajs/react";

const ProductForm = ({ product }: { product: ProductFormProps | null }) => {
  const isEditing = product !== null;

  return (
    <>
      <Head title={isEditing ? "Edit produk" : "Tambah produk"} />

      <main className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-4 py-8 md:px-8">
        <header>
          <h1 className="text-3xl font-bold">
            {isEditing ? "Edit produk" : "Tambah produk"}
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Isi informasi dasar produk. Jumlah stok dicatat terpisah.
          </p>
        </header>

        <Form
          action={isEditing ? `/products/${product.id}` : "/products"}
          method={isEditing ? "put" : "post"}
          className="space-y-5 rounded-xl border bg-card p-6 shadow-sm"
        >
          {({ processing, errors }) => (
            <>
              <div className="space-y-2">
                <Label htmlFor="sku">SKU</Label>

                <Input
                  id="sku"
                  name="sku"
                  defaultValue={product?.sku ?? ""}
                  placeholder="Contoh: BRG-001"
                  required
                />

                <InputError message={errors.sku} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Nama produk</Label>

                <Input
                  id="name"
                  name="name"
                  defaultValue={product?.name ?? ""}
                  placeholder="Contoh: Keyboard mekanik"
                  required
                />

                <InputError message={errors.name} />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="unit">Satuan</Label>

                  <Input
                    id="unit"
                    name="unit"
                    defaultValue={product?.unit ?? "pcs"}
                    placeholder="pcs"
                    required
                  />

                  <InputError message={errors.unit} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="min_stock">Batas stok minimum</Label>

                  <Input
                    id="min_stock"
                    name="min_stock"
                    type="number"
                    min={0}
                    step={1}
                    defaultValue={product?.min_stock ?? 0}
                    required
                  />

                  <InputError message={errors.min_stock} />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t pt-5">
                <Link
                  href="/products"
                  className="inline-flex h-9 items-center rounded-md px-4 text-sm"
                >
                  Batal
                </Link>

                <Button type="submit" disabled={processing}>
                  {processing
                    ? "Menyimpan"
                    : isEditing
                      ? "Simpan perubahan"
                      : "Tambah produk"}
                </Button>
              </div>
            </>
          )}
        </Form>
      </main>
    </>
  );
};

export default ProductForm;
