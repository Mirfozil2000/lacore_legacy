import { createEffect } from "effector";

import { createNotification } from "@/features/Notification/stores/NotificationStore";
import { CredentionalCookies } from "@server/types";

import { authApi } from "../api/transport";

export const authorizationByTokensFx = createEffect(
  async (tokens: CredentionalCookies) => {
    const response = await authApi.setServerCookies(tokens);

    if (!response) {
      createNotification({
        message: "Попробуйте перезагрузить страницу и попробовать еще раз",
        type: "error",
      });

      throw new Error("response is not resolved");
    }
  }
);

