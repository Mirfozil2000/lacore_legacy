import { NextPage } from "next";

import { CatalogPage } from "@/p_pages/CatalogPage";
import { CatalogPageParams } from "@/widgets/CatalogItemList";

const Catalog: NextPage<CatalogPageParams> = ({ params, searchParams }) => (
  <CatalogPage params={params} searchParams={searchParams} />
);
export default Catalog;
