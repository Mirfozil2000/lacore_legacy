"use client";
import { FC } from "react";

import { BreadCrumbs } from "@/features";
import { BlockLayout } from "@/layouts";
import { PageTitle } from "@/shared/components";
import { Orders } from "@/widgets/Orders";

export const OrdersPage: FC = () => (
  <>
    <BlockLayout bg="secondary" padding="breadCrumbs">
      <BreadCrumbs />
      <PageTitle className="mt-[32px] sPhone:mt-[40px] bPhone:mt-[32px] sTablet:mt-[36px] bTablet:mt-[36px]" />
    </BlockLayout>
    <BlockLayout bg="secondary" padding="catalog">
      <Orders />
    </BlockLayout>
  </>
);
