import { config } from "@/entities/config";
import { CurrencySlug } from "@/entities/currency";

export function getCurrencyIdByRegionId() {
  if (config.region === "ru") return CurrencySlug.RUB;
  // if (config.region === UZB_REGION_ID) return UZB_CURRENCY_ID;
  // if (config.region === KIR_REGION_ID) return KIR_CURRENCY_ID;
  // if (config.region === KAZ_REGION_ID) return KAZ_CURRENCY_ID;
  // if (config.region === TAJ_REGION_ID) return TAJ_CURRENCY_ID;
  return CurrencySlug.RUB;
}
