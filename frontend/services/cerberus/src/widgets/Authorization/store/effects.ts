import { isModelResolved } from "@lacore/transport";
import { createEffect } from "effector";

import { createNotification } from "@/features/Notification/stores/NotificationStore";
import { CredentionalCookies } from "@server/types";

import { invalidateAuthForm } from "./store";
import { authorizationApi } from "../api/transport";

export const tryAuthFx = createEffect(
  async ({
    login,
    password,
  }: {
    login: string;
    password: string;
  }): Promise<CredentionalCookies> => {
    const [response] = await authorizationApi.authorizationByForm(
      login,
      password
    );

    if (isModelResolved(response)) {
      const { accessToken, refreshToken } = response.data as {
        accessToken: string;
        refreshToken: string;
      };

      return {
        accessToken,
        refreshToken,
      };
    }

    createNotification({
      message: "Неверный логин или пароль",
      type: "error",
    });
    invalidateAuthForm();

    throw new Error("response is not resolved");
  }
);
