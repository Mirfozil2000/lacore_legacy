export enum ItemInfoSteps {
  SIMILAR = "SIMILAR",
  RECENT = "RECENT",
}

export const ItemInfoStepsTranslate = {
  [ItemInfoSteps.SIMILAR]: "Похожие товары",
  [ItemInfoSteps.RECENT]: "Недавно просмотренные",
};

export const order = [ItemInfoSteps.SIMILAR, ItemInfoSteps.RECENT];

export const titles: Record<ItemInfoSteps, string> = {
  [ItemInfoSteps.SIMILAR]: ItemInfoStepsTranslate[ItemInfoSteps.SIMILAR],
  [ItemInfoSteps.RECENT]: ItemInfoStepsTranslate[ItemInfoSteps.RECENT],
};
