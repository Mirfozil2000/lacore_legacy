import {
  KAZ_CURRENCY_ID,
  KIR_CURRENCY_ID,
  RU_CURRENCY_ID,
  TAJ_CURRENCY_ID,
  UZB_CURRENCY_ID,
} from "../../src/lib/constants";

export const personalPointsFiatRates = [
  { id: 1, currency_id: UZB_CURRENCY_ID, one_point_cost: 4000 },
  { id: 2, currency_id: RU_CURRENCY_ID, one_point_cost: 29 },
  { id: 3, currency_id: KIR_CURRENCY_ID, one_point_cost: 29 },
  { id: 4, currency_id: KAZ_CURRENCY_ID, one_point_cost: 29 },
  { id: 5, currency_id: TAJ_CURRENCY_ID, one_point_cost: 29 },
];
