import {
  CATALOG_CLEANSING_ID,
  CATALOG_SKIN_CARE_ID,
  CATALOG_SPEC_CARE_ID,
  CATALOG_DECOR_COSMETICS_ID,
  CATALOG_BODY_ID,
  CATALOG_PERFUME_ID,
  CATALOG_HAIR_ID,
} from "../../src/lib/constants";

export const catalog = [
  { id: CATALOG_CLEANSING_ID, slug: "cleansing" },
  { id: CATALOG_SKIN_CARE_ID, slug: "skin_care" },
  { id: CATALOG_SPEC_CARE_ID, slug: "spec_care" },
  { id: CATALOG_DECOR_COSMETICS_ID, slug: "decor_cosmetics" },
  { id: CATALOG_BODY_ID, slug: "body" },
  { id: CATALOG_PERFUME_ID, slug: "perfume" },
  { id: CATALOG_HAIR_ID, slug: "hair" },
];

export const catalogObj = {
  cleansing: CATALOG_CLEANSING_ID,
  skin_care: CATALOG_SKIN_CARE_ID,
  spec_care: CATALOG_SPEC_CARE_ID,
  decor_cosmetics: CATALOG_DECOR_COSMETICS_ID,
  body: CATALOG_BODY_ID,
  perfume: CATALOG_PERFUME_ID,
  hair: CATALOG_HAIR_ID,
};
