import { CatalogSlug } from "../catalog";
import { PersonalSlug } from "../personal";

export enum LINKS {
  MAIN = "/",
  BECOME_PARTNER = "/become-partner",
  CATALOG = "/catalog",
  LOGOUT = "/logout",
  CLEAN = "/" + CatalogSlug.CLEAN,
  SKIN = "/" + CatalogSlug.SKIN,
  SPEC = "/" + CatalogSlug.SPEC,
  DECOR = "/" + CatalogSlug.DECOR,
  BODY = "/" + CatalogSlug.BODY,
  PERFUME = "/" + CatalogSlug.PERFUME,
  HAIR = "/" + CatalogSlug.HAIR,
  CATALOG_MEN = "/men",
  SEARCH = "/search",
  PAGE_NOT_FOUND = "/404",
  CART = "/cart",
  PERSONAL = "/personal",
  PROFILE = "/" + PersonalSlug.PROFILE,
  ORDERS = "/" + PersonalSlug.ORDERS,
  WALLET = "/" + PersonalSlug.WALLET,
}

export const catalogLinks: Record<CatalogSlug, LINKS> = {
  [CatalogSlug.CLEAN]: LINKS.CLEAN,
  [CatalogSlug.SKIN]: LINKS.SKIN,
  [CatalogSlug.SPEC]: LINKS.SPEC,
  [CatalogSlug.DECOR]: LINKS.DECOR,
  [CatalogSlug.BODY]: LINKS.BODY,
  [CatalogSlug.PERFUME]: LINKS.PERFUME,
  [CatalogSlug.HAIR]: LINKS.HAIR,
};
export const personalLinks: Record<PersonalSlug, LINKS> = {
  [PersonalSlug.ORDERS]: LINKS.ORDERS,
  [PersonalSlug.PROFILE]: LINKS.PROFILE,
  [PersonalSlug.WALLET]: LINKS.WALLET,
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Links = Record<string, any>;
