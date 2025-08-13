import type { Metadata } from "next";

import { CartPage, CartSearchParams } from "@/p_pages/CartPage/CartPage";

export const metadata: Metadata = {
  title: "Магазин косметики Lacore",
  description: "Корейская косметика по лучшим ценам!",
  openGraph: {
    title: "Магазин косметики Lacore | Каталог",
    description: "Каталог товаров косметики Lacore",
  },
};

export default function Cart({ searchParams }: CartSearchParams) {
  return <CartPage searchParams={searchParams} />;
}
