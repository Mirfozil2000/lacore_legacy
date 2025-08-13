import React, { useEffect } from "react";

import { Response, isModelResolved, isNeedLogout, isNeedUpdateTokens } from "@lacore/transport";
import {
  ReadonlyURLSearchParams,
  redirect,
  useSearchParams,
} from "next/navigation";

import { config } from "@/entities/config";
import { LINKS } from "@/entities/routing";
import { UserEntity } from "@/entities/user";
import { authApi } from "@/entities/user/api/transport";
import { authUser, authorizationByTokens, loadUser } from "@/entities/user/store";
import { CredentionalCookies } from "@server/types";

import { AuthProviderProps } from "./types";

const addParamsToUrl = (url: URL, params: ReadonlyURLSearchParams) => {
  params.forEach((value, key) => {
    url.searchParams.set(key, value);
  });
};

async function getCkey(retpath: string) {
  const [response] = await authApi.getCkey();

  if (isModelResolved(response)) {
    const ckey = (response.data as { ckey: string }).ckey;
    const url = new URL(retpath);

    url.searchParams.set("ckey", ckey);
    url.searchParams.set("auth", 'true');

    if (typeof window === "undefined") {
      redirect(url.toString());
    }
    window.location.href = url.toString();
  }

  return;
}

/**
 * В кейсе загрузки пользователя на фротбэке при первом рендере страницы
 * устанавливаек кукисы или разлогинивает пользователя на фронте
 */
export const AuthProvider = ({
  children,
  action
}: React.PropsWithChildren<AuthProviderProps>) => {
  const params = useSearchParams();

  useEffect(() => {
    /**
     * Когда нужно сделать логаут на фронте
     */
    if (action && isNeedLogout(action as Response)) {
      const url = new URL(LINKS.LOGOUT, config.urls.cerber.front);
      addParamsToUrl(url, params);

      if (typeof window === "undefined") {
        redirect(url.toString());
      }

      window.location.href = url.toString();
    }

    /**
     * Когда пришел пользователь и поставили его в стор
     */
    if (action && isModelResolved(action as Response)) {
      loadUser(action.data as UserEntity);
      authUser();

      if (params.has('retpath')) {
        const retpath = params.get('retpath');

        retpath && getCkey(retpath as string);
      }
    }

    if (action && isNeedUpdateTokens(action as Response)) {
      if (typeof window === "undefined") {
        return;
      }

      authorizationByTokens(action.data as CredentionalCookies);
    }
  }, [action, params]);

  return children;
};
