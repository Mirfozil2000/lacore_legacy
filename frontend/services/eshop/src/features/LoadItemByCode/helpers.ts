import { Item } from "@/entities/items";

export function isFullItem(item: Item | null) {
  return Boolean(
    item?.details?.description &&
      item?.details?.composition &&
      item?.details?.usage
  );
}
