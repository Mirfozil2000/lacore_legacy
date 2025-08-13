import { NextRequest, NextResponse } from "next/server";

import { setAuthCookies } from "@server/cookies";

type AuthRequestParams = {
  accessToken: string;
  refreshToken: string;
};

export async function POST(request: NextRequest) {
  try {
    const requestProps: AuthRequestParams = await request.json();

    await setAuthCookies({
      accessToken: requestProps.accessToken,
      refreshToken: requestProps.refreshToken,
    });

    return NextResponse.json(
      {
        state: "success",
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        state: "error",
      },
      { status: 200 }
    );
  }
}
