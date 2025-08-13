import { NextPage } from "next";

import { OrderPageParams } from "@/entities/order/store/type";
import { OrderDetailsPage } from "@/p_pages/OrderDetailsPage";

const OrderPage: NextPage<OrderPageParams> = ({ params, searchParams }) => (
  <OrderDetailsPage params={params} searchParams={searchParams} />
);
export default OrderPage;
