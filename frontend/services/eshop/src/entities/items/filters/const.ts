export enum FilterSlug {
  SKIN_OILY = "skin_oily",
  SKIN_DRY = "skin_dry",
  SKIN_NORMAL = "skin_normal",
  SKIN_COMBINATION = "skin_combination",
  SKIN_SENSITIVE = "skin_sensitive",
  //////////////////////////
  ACTION_SMTH = "action_smth",
  //////////////////////////
  EFFECT_SMTH = "effect_smth",
  //////////////////////////
  DAY = "day",
  NIGHT = "night",
  MASKS = "masks",
  CLEANSING = "cleansing",
  SCRUBS = "scrubs",
  PEELING = "peeling",
  SERUM = "serum",
  CONCENTRATE = "concentrate",
  EYE = "eye",
}

export const FilterTranslation = {
  [FilterSlug.SKIN_OILY]: "Для жирная кожи",
  [FilterSlug.SKIN_DRY]: "Для сухая кожи",
  [FilterSlug.SKIN_NORMAL]: "Для нормальная кожи",
  [FilterSlug.SKIN_COMBINATION]: "Для комбинированная кожи",
  [FilterSlug.SKIN_SENSITIVE]: "Для чувствительная кожи",
  //////////////////////////
  [FilterSlug.ACTION_SMTH]: "action_smth",
  //////////////////////////
  [FilterSlug.EFFECT_SMTH]: "action_smth",
  //////////////////////////
  [FilterSlug.DAY]: "Кремы дневные",
  [FilterSlug.NIGHT]: "Кремы ночные",
  [FilterSlug.MASKS]: "Маски для лица",
  [FilterSlug.CLEANSING]: "Очищение",
  [FilterSlug.SCRUBS]: "Скрабы",
  [FilterSlug.PEELING]: "Пилинги",
  [FilterSlug.SERUM]: "Сыворотки",
  [FilterSlug.CONCENTRATE]: "Концентраты",
  [FilterSlug.EYE]: "Средства для век и рестниц",
};

export const skinTypesFilters: FilterSlug[] = [
  FilterSlug.SKIN_OILY,
  FilterSlug.SKIN_DRY,
  FilterSlug.SKIN_NORMAL,
  FilterSlug.SKIN_COMBINATION,
  FilterSlug.SKIN_SENSITIVE,
];

export const bubbleFilters: FilterSlug[] = [
  FilterSlug.DAY,
  FilterSlug.NIGHT,
  FilterSlug.MASKS,
  FilterSlug.CLEANSING,
  FilterSlug.SCRUBS,
  FilterSlug.PEELING,
  FilterSlug.SERUM,
  FilterSlug.CONCENTRATE,
  FilterSlug.EYE,
];
