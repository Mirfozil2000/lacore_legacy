import { Services } from "@lacore/transport";

import { clientApi } from "@/entities/api";

class Api {
  constructor(private transport: typeof clientApi) {}

  authorizationByForm(login: string, password: string) {
    const model = [
      {
        name: "get-tokens-by-form",
        params: { data: { login, password }, service: Services.CERBER },
      },
    ];

    return this.transport.request(model);
  }

  getCkeyToken() {
    const model = [
      {
        name: "get-ckey-token",
        params: { service: Services.CERBER, data: {} },
      },
    ];

    return this.transport.request(model);
  }
}

export const authorizationApi = new Api(clientApi);
