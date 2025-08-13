"use server";

import { setAuthCookies } from "@server/cookies";

export const logout = async () => {
  await setAuthCookies({ accessToken: "", refreshToken: "" }, 1000);
};
