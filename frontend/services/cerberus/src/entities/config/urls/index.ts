import { DEV_URLS, PRODUCTION_URLS } from "./urls";
import { Config } from "../types";

export const URLS: Config["urls"] =
  process.env.NEXT_PUBLIC_ENVIRONMENT === "dev" ? DEV_URLS : PRODUCTION_URLS;
