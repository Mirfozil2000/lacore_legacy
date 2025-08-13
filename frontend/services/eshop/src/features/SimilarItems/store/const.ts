import { CatalogSlug } from "@/entities/catalog";
import { CurrencySlug } from "@/entities/currency";
import { Item } from "@/entities/items";

export const pseudoResponse: Item[] = [
  {
    id: 1,
    code: "1049",
    name: "Очищающая пенка для лица с отбеливающим эффектом ",
    isNew: false,
    catalogSlug: "cleansing" as CatalogSlug,
    price: {
      retailPrice: 498,
      distributorPrice: 498,
      currencySlug: CurrencySlug.RUB,
    },
    points: 4.5,
  },
  {
    id: 2,
    code: "1050",
    name: "Очищающая пенка для лица с экс. секрета улитки",
    isNew: false,
    catalogSlug: "cleansing" as CatalogSlug,
    price: {
      retailPrice: 523,
      distributorPrice: 523,
      currencySlug: CurrencySlug.RUB,
    },
    points: 4.5,
  },
  {
    id: 3,
    code: "1120",
    name: "Очищающая пенка для лица  Synake ",
    isNew: false,
    catalogSlug: "cleansing" as CatalogSlug,
    price: {
      retailPrice: 523,
      distributorPrice: 523,
      currencySlug: CurrencySlug.RUB,
    },
    points: 4.7,
  },
  {
    id: 4,
    code: "1118",
    name: "Очищающая пенка для лица  Black caviar",
    isNew: false,
    catalogSlug: "cleansing" as CatalogSlug,
    price: {
      retailPrice: 532,
      distributorPrice: 532,
      currencySlug: CurrencySlug.RUB,
    },
    points: 4,
  },
];
