export enum SortOptions {
  BY_NAME = "by_name",
  PRICE_ASC = "price_asc",
  PRICE_DESC = "price_desc",
}

export const sortOptions = [
  { label: "по названию", value: SortOptions.BY_NAME },
  { label: "сначала дешевые", value: SortOptions.PRICE_ASC },
  { label: "сначала дорогие", value: SortOptions.PRICE_DESC },
];
