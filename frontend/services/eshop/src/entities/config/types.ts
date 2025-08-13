export enum ENVIRONMENTS {
  DEV = "dev",
  PRODUCTION = "production",
}

type URL = {
  front: string;
  frontback: string;
  backend: string;
}

export type Config = {
  urls: {
    cerber: URL;
    eshop: URL;
  };
  port: string;
  environment: ENVIRONMENTS;
  lang: string;
  region: string;
  recaptchaToken: string;
  isMobile: boolean;
  isAuth: boolean;
};
