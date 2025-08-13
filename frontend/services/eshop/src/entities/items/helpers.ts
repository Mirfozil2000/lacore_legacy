import { Item, ItemDbResponse } from "./types";

export function dbToReponseItemMapper(items: ItemDbResponse[]) {
  return items?.map(
    (elem: ItemDbResponse): Item => ({
      ...elem,
      points: elem.price.personalPoints,
    })
  );
}
