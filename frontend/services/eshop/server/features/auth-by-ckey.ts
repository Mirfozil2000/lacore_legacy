"use server";

import { isModelRejected, isModelResolved } from "@lacore/transport";

import { cerberApi } from "../transport";
import { CredentionalCookies } from "../types";
import { ErrorArgs, translateError, TranslationError } from "@/shared/translate";

export const authByCkey = async (ckey: string): Promise<null | CredentionalCookies> => {
  const model = [
    {
      name: "get-tokens-by-ckey",
      params: {
        ckey,
      },
    },
  ];
  const [response] = await cerberApi.request(model);

  if (isModelResolved(response)) {
    return response.data as CredentionalCookies;
  }
  if (isModelRejected(response)) {
    const error = response.error as ErrorArgs;
    throw new TranslationError(translateError(error));
  }
  throw new Error(
    "Возникла неизвестная ошибка, перезагрузите страницу"
  );

  return null;
};
