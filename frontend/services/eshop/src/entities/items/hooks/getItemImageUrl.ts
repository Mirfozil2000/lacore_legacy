import { ItemCode } from "../types";

export function getItemImageUrl(itemCode: ItemCode, size: "big" | "small") {
  return (
    "/items/" + itemCode + (size === "big" ? "_1200-1344.png" : "_600-672.png")
  );
}
