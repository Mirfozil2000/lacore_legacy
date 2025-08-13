import { config } from "../config";

export const RU_REGION_ID = 2;

export function getRegion() {
  return config.region === "ru" ? RU_REGION_ID : 0;
}
