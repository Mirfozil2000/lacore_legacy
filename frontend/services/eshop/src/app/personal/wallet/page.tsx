import type { Metadata } from "next";

import { WalletPage } from "@/p_pages/WalletPage";

export const metadata: Metadata = {
  title: "Магазин косметики Lacore",
  description: "Корейская косметика по лучшим ценам!",
  openGraph: {
    title: "Магазин косметики Lacore | Каталог",
    description: "Каталог товаров косметики Lacore",
  },
};

export default function Cart() {
  return <WalletPage />;
}
