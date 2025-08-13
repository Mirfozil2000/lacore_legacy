import { NextRequest, NextResponse } from "next/server";

import { ACCESS_TOKEN, REFRESH_TOKEN } from "@server/const";
import { logoutUserIfNeed, setSession } from "@server/middleware";
import { loginByCkey } from "@server/middleware/login-by-ckey";

import { config } from "./entities/config";

export const ACCESS_TOKEN_EXPIRES = 1000 * 60 * 60 * 24 * 14;
export const REFRESH_TOKEN_EXPIRES = 1000 * 60 * 60 * 24 * 30;

export async function middleware(req: NextRequest) {
  const nextResponse = NextResponse.next();
  const url = new URL(req.nextUrl.basePath, req.nextUrl.href);
  const domain = config.urls.eshop.front
    .replace(`:${config.port}`, "")
    .replace("http://", "")
    .replace("https://", "");
  // Порядок важен - первая всегда сессия
  await setSession(req, nextResponse);
  // Далее, авторизация через ckey
  const isAuthComplete = await loginByCkey(req);

  if (isAuthComplete) {
    url.searchParams.delete("ckey");
    url.searchParams.delete("auth");

    const redirect = NextResponse.redirect(url.toString());

    redirect.cookies
      .set({
        name: ACCESS_TOKEN,
        httpOnly: true,
        secure: true,
        value: isAuthComplete.accessToken,
        path: "/",
        domain: domain,
        expires: Date.now() + ACCESS_TOKEN_EXPIRES,
      })
      .set({
        name: REFRESH_TOKEN,
        httpOnly: true,
        secure: true,
        value: isAuthComplete.refreshToken,
        path: "/",
        domain: domain,
        expires: Date.now() + REFRESH_TOKEN_EXPIRES,
      });

    return redirect;
  }

  await logoutUserIfNeed(req, nextResponse);

  return nextResponse;
}
