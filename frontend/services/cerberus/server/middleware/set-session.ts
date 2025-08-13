"use server";

import { SignJWT } from "jose";
import { nanoid } from "nanoid";
import { NextRequest, NextResponse } from "next/server";

import { config } from "@/entities/config";
import { SESSION } from "@server/const";

export const setSession = async (
  req: NextRequest,
  res: NextResponse<unknown>
) => {
  const sessionID = req.cookies.get(SESSION)?.value;
  const expires = new Date();
  const domain = config.urls.cerber.front.replace(`:${config.port}`, '').replace('http://', '').replace('https://', '');

  expires.setFullYear(new Date().getFullYear() + 2);

  if (!sessionID) {
    const session = await new SignJWT({
      uid: nanoid(),
    })
      .setExpirationTime("2y")
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .sign(new TextEncoder().encode(process.env.SESSION_SECRET as string));

    res.cookies.set({
      name: SESSION,
      httpOnly: true,
      secure: true,
      value: session,
      path: "/",
      domain,
      expires: expires,
    });
  }
};
