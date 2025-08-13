import { useRouter } from "next/navigation";

import { Item, getItemPageUrl } from "@/entities/items";

export const useLinkToItemCallback = (item: Item) => {
  const { push } = useRouter();
  const link = getItemPageUrl(item);

  return () => push(link);
};
