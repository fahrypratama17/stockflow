import { dashboard, login, register } from "@/routes";
import { Benefit, WelcomeNavigation } from "@/types/welcome";
import { usePage } from "@inertiajs/react";

const benefits: Benefit[] = [
  {
    icon: "boxes",
    title: "Produk lebih tertata",
    description:
      "Simpan SKU, satuan, dan batas stok minimum dalam satu tempat yang mudah dicari.",
  },
  {
    icon: "movement",
    title: "Perubahan stok tercatat",
    description:
      "Setiap stok masuk dan keluar memiliki riwayat sehingga perubahan jumlahnya jelas.",
  },
  {
    icon: "shield",
    title: "Cegah stok minus",
    description:
      "Transaksi keluar divalidasi berdasarkan stok tersedia sebelum disimpan.",
  },
];

export function useWelcomeContent(): {
  navigation: WelcomeNavigation;
  benefits: Benefit[];
  year: number;
} {
  const { auth } = usePage().props;
  const isAuthenticated = Boolean(auth.user);

  return {
    navigation: {
      isAuthenticated,
      primaryHref: isAuthenticated ? dashboard().url : register().url,
      primaryLabel: isAuthenticated ? "Buka dashboard" : "Mulai gratis",
      loginHref: login().url,
    },

    benefits,
    year: new Date().getFullYear(),
  };
}
