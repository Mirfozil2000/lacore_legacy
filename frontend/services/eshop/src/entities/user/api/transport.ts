import { CredentionalCookies } from "@server/types";

class AuthApi {
  async setServerCookies(params: CredentionalCookies) {
    try {
      await fetch("/api/auth", {
        cache: "no-store",
        method: "POST",
        body: JSON.stringify({
          mode: "cookie",
          accessToken: params.accessToken,
          refreshToken: params.refreshToken,
        }),
      });

      return true;
    } catch (e) {
      return false;
    }
  }
}

export const authApi = new AuthApi();
