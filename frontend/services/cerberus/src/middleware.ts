import { NextRequest, NextResponse } from "next/server";

import { logoutUserIfNeed, setSession } from "@server/middleware";

export async function middleware(req: NextRequest) {
  const nextResponse = NextResponse.next();

  await setSession(req, nextResponse);
  await logoutUserIfNeed(req, nextResponse);

  return nextResponse;
}
