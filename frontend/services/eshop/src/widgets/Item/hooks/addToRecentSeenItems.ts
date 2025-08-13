import { Item } from "@/entities/items";

export const addToRecentSeenItems = (item: Item) => {
  const stringObject = localStorage.getItem("recentItems") || "";

  const recentItems: Item[] = !stringObject.length
    ? []
    : JSON.parse(stringObject);

  const isRecent = Boolean(
    recentItems.filter((recentItem) => recentItem?.code === item?.code).length
  );

  if (!isRecent) {
    if (recentItems.length === 4) recentItems.shift();
    recentItems.push(item);
  }

  localStorage.setItem("recentItems", JSON.stringify(recentItems));
};
