import { ArrowLeftRight, ChartNoAxesCombined, PackagePlus } from 'lucide-react';

export const benefits = [
  {
    title: "Produk lebih tertata",
    description:
      "Kelola seluruh informasi produk dalam satu tempat. Temukan barang lebih mudah tanpa pencatatan yang berantakan.",
    image: "/images/organized-boxes.svg",
    className: "lg:col-span-3 lg:row-span-2",
    imageClassName: "h-44 sm:h-60",
  },
  {
    title: "Setiap perubahan tercatat",
    description:
      "Ketahui setiap pergerakan barang masuk dan keluar tanpa kehilangan jejak transaksi.",
    image: "/images/stock-movement.svg",
    className: "lg:col-span-2",
    imageClassName: "h-24 sm:h-28",
  },
  {
    title: "Cegah stok minus",
    description:
      "Kurangi kesalahan pencatatan dengan validasi stok otomatis sebelum transaksi disimpan.",
    image: "/images/stock-validation.svg",
    className: "lg:col-span-2 bg-primary/5",
    imageClassName: "h-24 sm:h-28",
  },
];

export const steps = [
  {
    id: "01",
    icon: PackagePlus,
    title: "Tambahkan produk",
    description:
      "Daftarkan produk, lengkapi identitas barang, dan tentukan batas minimum persediaan.",
  },
  {
    id: "02",
    icon: ArrowLeftRight,
    title: "Catat pergerakan stok",
    description:
      "Catat barang masuk dan keluar dengan jumlah persediaan yang diperbarui secara otomatis.",
  },
  {
    id: "03",
    icon: ChartNoAxesCombined,
    title: "Pantau persediaan",
    description:
      "Lihat kondisi stok terkini dan telusuri setiap perubahan melalui riwayat transaksi.",
  },
];
