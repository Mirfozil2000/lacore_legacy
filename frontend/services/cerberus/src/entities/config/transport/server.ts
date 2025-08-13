import { Config as TransportConfig } from "@lacore/transport";

import { getCookie, setAuthCookies } from "@server/cookies";
import { updateAccessToken } from "@server/features/update-access-token";

import { config as appConfig } from "../config";

export const cerberServerTransportConfig: TransportConfig = {
  url: `${appConfig.urls.cerber.backend}/handler`,
  logger: {
    log: (data: unknown) => console.log("serverTransport", data),
  },
  getCookie: async (cookieName: string) => getCookie(cookieName),
  tryAuthUser: async () => {
    const data = await updateAccessToken();

    try {
      if (data) {
        setAuthCookies(data);
      }
    } catch (_) { /* empty */ }

    return data;
  },
  logout: () => {
    try {
      setAuthCookies({
        accessToken: '',
        refreshToken: '',
      }, Date.now() - 100000);
    } catch (_) { /* empty */ }
  },
};

export const eshopServerTransportConfig: TransportConfig = {
  ...cerberServerTransportConfig,
  url: `${appConfig.urls.eshop.backend}/handler`,
};
