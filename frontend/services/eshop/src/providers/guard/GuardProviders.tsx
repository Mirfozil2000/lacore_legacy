import React from "react";

import {
  ReadonlyURLSearchParams,
  redirect,
  usePathname,
  useSearchParams,
} from "next/navigation";

import { config } from "@/entities/config";
import { LINKS } from "@/entities/routing";
import { Spinner } from "@/shared/components";

import { GUARD_ROUTES, REDIRECT_IF_AUTH } from "./const";

export type GuardProvidersProps = {
  isAuth: boolean;
};

const FullSiteSpinner = () => (
  <div className="w-[100%] h-[100%] bg-primary">
    <Spinner global />
  </div>
);

const addParamsToUrl = (url: URL, params: ReadonlyURLSearchParams) => {
  params.forEach((value, key) => {
    url.searchParams.set(key, value);
  });
};

/**
 * Защищает роуты от доступа неавторизованных пользователей
 * Так же, редиректит авторизованных пользователей с роутов, которые не должны быть доступны им
 */
export const GuardProvider = ({
  children,
  isAuth,
}: React.PropsWithChildren<GuardProvidersProps>) => {
  const pathname = usePathname();
  const params = useSearchParams();

  const weAreOnGuardedRoute = GUARD_ROUTES.find((route) => route === pathname);

  if (weAreOnGuardedRoute && !isAuth) {
    /**
     * Тут редирект на цербер!
     */
    const url = new URL(LINKS.MAIN, config.urls.eshop.front);
    url.searchParams.set(
      "retpath",
      new URL(pathname, config.urls.eshop.front).toString()
    );
    addParamsToUrl(url, params);

    if (typeof window === "undefined") {
      redirect(url.toString());
    }

    window.location.href = url.toString();
    return <FullSiteSpinner />;
  }

  const weAreOnRedirectIfAuthRoute = REDIRECT_IF_AUTH.find(
    (route) => route === pathname
  );

  if (weAreOnRedirectIfAuthRoute && isAuth) {
    const url = new URL(LINKS.MAIN, config.urls.eshop.front);
    addParamsToUrl(url, params);

    if (typeof window === "undefined") {
      redirect(url.toString());
    }

    window.location.href = url.toString();
    return <FullSiteSpinner />;
  }

  return children;
};
