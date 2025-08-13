import { Item } from "@/entities/items";
import { LINKS } from "@/entities/routing";

export const getItemPageUrl = (item: Item) =>
  LINKS.CATALOG + "/" + item.catalogSlug + "/" + item.code;
