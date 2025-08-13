import type { Metadata } from "next";

import { OrdersPage } from "@/p_pages/OrdersPage";

export const metadata: Metadata = {
  title: "Магазин косметики Lacore",
  description: "Корейская косметика по лучшим ценам!",
  openGraph: {
    title: "Магазин косметики Lacore | Каталог",
    description: "Страница заказрв косметики Lacore",
  },
};

export default function Cart() {
  return <OrdersPage />;
}
