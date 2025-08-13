import { LINKS, Links } from "./types";
import { CatalogSlug, CatalogTranslation } from "../catalog";
import { PersonalTranslation, PersonalSlug } from "../personal";

export const pathNameList: Links = {
  [LINKS.MAIN]: {
    breadcrumbs: "Главная",
    title: "Главная",
  },
  [LINKS.CATALOG]: {
    breadcrumbs: "Каталог",
    title: "Каталог",
    [LINKS.CLEAN]: {
      breadcrumbs: CatalogTranslation[CatalogSlug.CLEAN],
      title: CatalogTranslation[CatalogSlug.CLEAN],
      _FINAL: true,
    },
    [LINKS.SKIN]: {
      breadcrumbs: CatalogTranslation[CatalogSlug.SKIN],
      title: CatalogTranslation[CatalogSlug.SKIN],
      _FINAL: true,
    },
    [LINKS.SPEC]: {
      breadcrumbs: CatalogTranslation[CatalogSlug.SPEC],
      title: CatalogTranslation[CatalogSlug.SPEC],
      _FINAL: true,
    },
    [LINKS.DECOR]: {
      breadcrumbs: CatalogTranslation[CatalogSlug.DECOR],
      title: CatalogTranslation[CatalogSlug.DECOR],
      _FINAL: true,
    },
    [LINKS.BODY]: {
      breadcrumbs: CatalogTranslation[CatalogSlug.BODY],
      title: CatalogTranslation[CatalogSlug.BODY],
      _FINAL: true,
    },
    [LINKS.PERFUME]: {
      breadcrumbs: CatalogTranslation[CatalogSlug.PERFUME],
      title: CatalogTranslation[CatalogSlug.PERFUME],
      _FINAL: true,
    },
    [LINKS.HAIR]: {
      breadcrumbs: CatalogTranslation[CatalogSlug.HAIR],
      title: CatalogTranslation[CatalogSlug.HAIR],
      _FINAL: true,
    },
    // [LINKS.CATALOG_COMPLEX]: {
    //     breadcrumbs: "Комплексный уход",
    //     title: "Комплексный уход",
    //     "/snake": {
    //         breadcrumbs: "snake",
    //         title: "snake",
    //         _FINAL: true,
    //     },
    // },
  },
  [LINKS.SEARCH]: {
    breadcrumbs: "Поиск",
    title: "Результаты поиска",
    _FINAL: true,
  },
  [LINKS.CART]: {
    breadcrumbs: "Корзина",
    title: "Корзина",
    _FINAL: true,
  },
  [LINKS.PERSONAL]: {
    breadcrumbs: "Личный кабинет",
    title: "Личный кабинет",
    [LINKS.PROFILE]: {
      breadcrumbs: PersonalTranslation[PersonalSlug.PROFILE],
      title: PersonalTranslation[PersonalSlug.PROFILE],
      _FINAL: true,
    },
    [LINKS.ORDERS]: {
      breadcrumbs: PersonalTranslation[PersonalSlug.ORDERS],
      title: PersonalTranslation[PersonalSlug.ORDERS],
      _FINAL: true,
    },
    [LINKS.WALLET]: {
      breadcrumbs: PersonalTranslation[PersonalSlug.WALLET],
      title: PersonalTranslation[PersonalSlug.WALLET],
      _FINAL: true,
    },
  },
};
