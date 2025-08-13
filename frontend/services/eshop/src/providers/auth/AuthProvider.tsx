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
import { authorizationByTokens, loadUser } from "@/entities/user/store";
import { CredentionalCookies } from "@server/types";

import { AuthProviderProps } from "./types";

const addParamsToUrl = (url: URL, params: ReadonlyURLSearchParams) => {
  params.forEach((value, key) => {
    url.searchParams.set(key, value);
  });
};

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
      const url = new URL(LINKS.LOGOUT, config.urls.eshop.front);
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
    }

    if (action && isNeedUpdateTokens(action as Response)) {
      if (typeof window === "undefined") {
        return;
      }

      authorizationByTokens(action.data as CredentionalCookies);
    }
  }, [action, params]);

  if (action && isModelResolved(action as Response)) {
    loadUser(action.data as UserEntity);
  }

  return children;
};
