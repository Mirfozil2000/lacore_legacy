import { FC } from "react";

import { OrderPageParams } from "@/entities/order/store/type";
import { BreadCrumbs } from "@/features";
import { BlockLayout } from "@/layouts";
import { PageTitle } from "@/shared/components";
import { OrderDetails } from "@/widgets";

export const OrderDetailsPage: FC<OrderPageParams> = ({
  params,
  searchParams,
}) => (
  <>
    <BlockLayout bg="secondary" padding="breadCrumbs">
      <BreadCrumbs params="last" />
    </BlockLayout>
    <BlockLayout bg="secondary" padding="breadCrumbs">
      <PageTitle title={`Заказ № ${params.orderId}`} />
    </BlockLayout>
    <BlockLayout bg="secondary" padding="Item">
      <OrderDetails orderId={+params.orderId} searchParams={searchParams} />
    </BlockLayout>
    <BlockLayout bg="secondary" padding="Item" />
  </>
);
