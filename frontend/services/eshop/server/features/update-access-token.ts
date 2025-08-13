"use server";

import { isModelRejected, isModelResolved } from "@lacore/transport";

import { cerberApi } from "..";
import { getAuthCookies, setAuthCookies } from "../cookies";
import { CredentionalCookies } from "../types";
import { ErrorArgs, translateError, TranslationError } from "@/shared/translate";

export async function updateAccessToken(): Promise<CredentionalCookies | null> {
  try {
    const cookies = await getAuthCookies();

    if (cookies.refreshToken) {
      const model = [{ name: "get-tokens-by-refresh-token", params: {} }];
      const [response] = await cerberApi.request(model);

      if (isModelResolved(response)) {
        try {
          await setAuthCookies(response.data as CredentionalCookies);
        } catch (_) {
          //
        }

        return response.data as CredentionalCookies;
      }
      if (isModelRejected(response)) {
        const error = response.error as ErrorArgs;
        throw new TranslationError(translateError(error));
      }
      throw new Error(
        "Возникла неизвестная ошибка, перезагрузите страницу"
      );
    }

    return null;
  } catch (error) {
    return null;
  }
}
