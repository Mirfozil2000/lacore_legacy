import {
  KAZ_CURRENCY_ID,
  KAZ_REGION_ID,
  KIR_CURRENCY_ID,
  KIR_REGION_ID,
  RU_CURRENCY_ID,
  RU_REGION_ID,
  TAJ_CURRENCY_ID,
  TAJ_REGION_ID,
  UZB_CURRENCY_ID,
  UZB_REGION_ID,
} from "@lib/constants";
import { ArgumentInvalidException } from "@lib/exception";

export function getCurrencyIdByRegionId(regionId: number) {
  if (regionId === RU_REGION_ID) return RU_CURRENCY_ID;
  if (regionId === UZB_REGION_ID) return UZB_CURRENCY_ID;
  if (regionId === KIR_REGION_ID) return KIR_CURRENCY_ID;
  if (regionId === KAZ_REGION_ID) return KAZ_CURRENCY_ID;
  if (regionId === TAJ_REGION_ID) return TAJ_CURRENCY_ID;

  throw new ArgumentInvalidException({
    message: "no-such-region",
    details: { regionId },
  });
}
