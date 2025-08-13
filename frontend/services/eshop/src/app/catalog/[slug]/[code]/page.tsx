import { NextPage } from "next";

import { ItemPage as Item } from "@/p_pages/ItemPage";
import { ItemPageParams } from "@/widgets";

const ItemPage: NextPage<ItemPageParams> = ({ params }) => (
  <Item params={params} />
);
export default ItemPage;
