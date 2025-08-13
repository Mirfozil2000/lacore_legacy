export enum CatalogSlug {
  CLEAN = "cleansing",
  SKIN = "skin_care",
  SPEC = "spec_care",
  DECOR = "decor_cosmetics",
  BODY = "body",
  PERFUME = "perfume",
  HAIR = "hair",
}

export const CatalogTranslation = {
  [CatalogSlug.CLEAN]: "Очищение",
  [CatalogSlug.SKIN]: "Уход за кожей",
  [CatalogSlug.SPEC]: "Специальный уход",
  [CatalogSlug.DECOR]: "Декоративная косметика",
  [CatalogSlug.BODY]: "Уход за телом",
  [CatalogSlug.PERFUME]: "Парфюмерия",
  [CatalogSlug.HAIR]: "Уход за волосами",
};

export const catalogList: CatalogSlug[] = [
  CatalogSlug.CLEAN,
  CatalogSlug.SKIN,
  CatalogSlug.SPEC,
  CatalogSlug.DECOR,
  CatalogSlug.BODY,
  CatalogSlug.PERFUME,
  CatalogSlug.HAIR,
];

export const catalogCards: Exclude<CatalogSlug, CatalogSlug.HAIR>[][] = [
  [CatalogSlug.CLEAN, CatalogSlug.SKIN],
  [CatalogSlug.SPEC, CatalogSlug.DECOR],
  [CatalogSlug.BODY, CatalogSlug.PERFUME],
];
