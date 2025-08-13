"use server";

import {
  States,
  isModelRejected,
  isModelResolved,
  isNeedLogout,
  isNeedUpdateTokens,
} from "@lacore/transport";

import { UserEntity } from "@/entities/user/types";
import { CredentionalCookies } from "@server/types";
import { ErrorArgs, translateError, TranslationError } from "@/shared/translate";

import { getAuthCookies } from "../../cookies";
import { cerberApi } from "../../transport";

export type SetAuthCookieAction = {
  state: States.NeedUpdateTokens;
  data: CredentionalCookies;
};

export type LogoutUserAction = {
  state: States.Logout;
  data?: Record<string, unknown>;
};

export type NoAuthAction = null;

export type UserAction = {
  state: States.Success;
  data: UserEntity;
};

export type AuthUserOnServerResponse =
  | SetAuthCookieAction
  | LogoutUserAction
  | NoAuthAction
  | UserAction;

export async function authUserOnServer(): Promise<AuthUserOnServerResponse> {
  try {
    const cookies = await getAuthCookies();

    if (cookies.accessToken && cookies.refreshToken) {
      const model = [
        { name: "get-user-by-at", params: { token: cookies.accessToken } },
      ];
      const [response] = await cerberApi.request(model, {
        useServerOnly: true,
      });

      if (isModelResolved(response)) {
        return {
          state: States.Success,
          data: response.data as UserEntity,
        };
      }
      if (isModelRejected(response)) {
        const error = response.error as ErrorArgs;
        throw new TranslationError(translateError(error));
      }

      if (isNeedUpdateTokens(response) || isNeedLogout(response)) {
        return response;
      }
    }
    return null;
  } catch (error) {
    return null;
  }
}
