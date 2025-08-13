import { createEffect } from "effector";

import { createNotification } from "@/features/Notification/stores/NotificationStore";
import { CredentionalCookies } from "@server/types";

import { authApi } from "../api/transport";

export const authorizationByTokensFx = createEffect(
  async (tokens: CredentionalCookies) => {
    const response = await authApi.setServerCookies(tokens);

    if (!response) {
      createNotification({
        message:
          "Вы успешно зарегистрировались, но что-то пошло не так, пожалуйста, перезагрузите страницу и попробуйте войти в свой аккаунт",
        type: "error",
      });

      throw new Error("response is not resolved");
    }
  }
);
