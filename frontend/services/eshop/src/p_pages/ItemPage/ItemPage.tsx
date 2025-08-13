import { FC } from "react";

import { BreadCrumbs } from "@/features";
import { BlockLayout } from "@/layouts";
import { PopularAndRecentSeenItems, Item, ItemPageParams } from "@/widgets";

export const ItemPage: FC<ItemPageParams> = ({ params }) => (
  <>
    <BlockLayout bg="secondary" padding="breadCrumbs">
      <BreadCrumbs params={params.slug} />
    </BlockLayout>
    <BlockLayout bg="secondary" padding="Item">
      <Item params={params} />
    </BlockLayout>
    <BlockLayout bg="white" padding="Item">
      <PopularAndRecentSeenItems itemCode={params.code} />
    </BlockLayout>
    <BlockLayout bg="secondary" padding="Item" />
  </>
);
