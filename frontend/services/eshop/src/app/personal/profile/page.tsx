import type { Metadata } from "next";

import { ProfilePage } from "@/p_pages/ProfilePage";

export const metadata: Metadata = {
  title: "Магазин косметики Lacore",
  description: "Корейская косметика по лучшим ценам!",
  openGraph: {
    title: "Магазин косметики Lacore | Каталог",
    description: "Каталог товаров косметики Lacore",
  },
};

export default function Cart() {
  return <ProfilePage />;
}
