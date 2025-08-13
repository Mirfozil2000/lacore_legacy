import { Config, ENVIRONMENTS } from "./types";
import { URLS } from "./urls";

export const config: Config = {
  urls: URLS,
  port: process.env.NEXT_PUBLIC_PORT || "4000",
  environment:
    process.env.NEXT_PUBLIC_ENVIRONMENT === "dev"
      ? ENVIRONMENTS.DEV
      : ENVIRONMENTS.PRODUCTION,
  lang: "ru",
  region: "ru",
  recaptchaToken: process.env.NEXT_PUBLIC_RECAPTCHA_SECRET_KEY || "",
  isMobile: false,
  isAuth: false,
};
