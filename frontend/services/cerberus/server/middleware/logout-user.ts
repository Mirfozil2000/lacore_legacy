"use server";

import { NextRequest, NextResponse } from "next/server";

import { config } from "@/entities/config";
import { LINKS } from "@/entities/routing";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "@server/const";

export const logoutUserIfNeed = async (
  req: NextRequest,
  res: NextResponse<unknown>
) => {
  if (req.nextUrl.pathname === LINKS.LOGOUT) {
    const domain = config.urls.cerber.front.replace(`:${config.port}`, '').replace('http://', '').replace('https://', '');

    for (const name of [ACCESS_TOKEN, REFRESH_TOKEN]) {
      res.cookies.set({
        name: name,
        httpOnly: true,
        secure: true,
        value: "",
        path: "/",
        domain,
        expires: Date.now() - 100000,
      });
    }
  }
};
