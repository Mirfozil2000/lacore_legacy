"use server";

import { NextRequest } from "next/server";

import { authByCkey } from "@server/features/auth-by-ckey";
import { CredentionalCookies } from "@server/types";

export const loginByCkey = async (
  req: NextRequest,
): Promise<null | CredentionalCookies> => {
  const searchParams = req.nextUrl.searchParams;

  if (searchParams.has("ckey") && searchParams.has("auth")) {
    const ckey = searchParams.get("ckey") || '';
    return authByCkey(ckey);
  }

  return null;
};
