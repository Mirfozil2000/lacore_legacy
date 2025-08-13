import { Services } from "@lacore/transport";

import { clientApi } from "@/entities/api";
import { CredentionalCookies } from "@server/types";

class AuthApi {
  constructor(private transport: typeof clientApi) {}

  async setServerCookies(params: CredentionalCookies) {
    try {
      await fetch("/api/auth", {
        cache: "no-store",
        method: "POST",
        body: JSON.stringify({
          accessToken: params.accessToken,
          refreshToken: params.refreshToken,
        }),
      });

      return true;
    } catch (e) {
      return false;
    }
  }

  getCkey() {
    const model = [
      {
        name: "get-ckey-token",
        params: {
          data: {},
          service: Services.CERBER,
        }
      },
    ];

    return this.transport.request(model);
  }
}

export const authApi = new AuthApi(clientApi);
