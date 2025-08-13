"use server";

import { cookies } from "next/headers";

import { ACCESS_TOKEN, ACCESS_TOKEN_EXPIRES, REFRESH_TOKEN, REFRESH_TOKEN_EXPIRES } from "./const";
import { CredentionalCookies } from "./types";
import { config } from "../src/entities/config";

export const getCookie = (name: string) => cookies().get(name)?.value ?? "";

export async function setAuthCookies(
  cookiesProps: CredentionalCookies,
  expires?: number
) {
  const { accessToken, refreshToken } = cookiesProps;
  const domain = config.urls.cerber.front.replace(`:${config.port}`, '').replace('http://', '').replace('https://', '');

  cookies().set(ACCESS_TOKEN, accessToken || "", {
    expires:
      expires !== undefined ? expires : Date.now() + ACCESS_TOKEN_EXPIRES,
    httpOnly: true,
    secure: true,
    path: "/",
    domain,
  });
  cookies().set(REFRESH_TOKEN, refreshToken || "", {
    expires:
      expires !== undefined ? expires : Date.now() + REFRESH_TOKEN_EXPIRES,
    httpOnly: true,
    secure: true,
    path: "/",
    domain,
  });
}

export async function getAuthCookies(): Promise<CredentionalCookies> {
  const accessToken = getCookie(ACCESS_TOKEN);
  const refreshToken = getCookie(REFRESH_TOKEN);

  return {
    accessToken,
    refreshToken,
  };
}
