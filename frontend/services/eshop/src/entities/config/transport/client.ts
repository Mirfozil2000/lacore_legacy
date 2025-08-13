import { ClientConfig as TransportConfig } from "@lacore/transport";

import { config as appConfig } from "../config";

export const clientTransport: TransportConfig = {
  url: `${appConfig.urls.eshop.frontback}/models`,
  logout: () => {},
  logger: {
    log: (data: unknown) => console.log('clientTransport', data),
  },
};
