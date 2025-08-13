import { isModelResolved } from "@lacore/transport";
import { createEffect } from "effector";

import { createNotification } from "@/features/Notification/stores/NotificationStore";

import { antiRobotApi } from "../api/transport";
import { ExecuteGoogleRecaptcha } from "../types";

export const getClientRecaptchaTokenFx = createEffect(
  async (executeGoogleRecaptcha: ExecuteGoogleRecaptcha): Promise<string> => {
    if (executeGoogleRecaptcha) {
      const token = await executeGoogleRecaptcha("registration");

      if (!token) {
        createNotification({
          message:
            "Что-то пошло не так, пожалуйста, перезагрузите страницу и попробуйте еще раз",
          type: "error",
        });

        throw new Error("token does not exist");
      }

      return token;
    }

    throw new Error("executeGoogleRecaptcha is not defined");
  }
);

export const verifyActivityByRecaptchaFx = createEffect(
  async (recaptchaToken: string) => {
    const [response] = await antiRobotApi.verifyPhoneNumber(recaptchaToken);

    if (isModelResolved(response)) {
      const { token, userValid } = response.data as {
        userValid: boolean;
        token: string;
      };

      if (!userValid) {
        // кейс с роботом
        createNotification({
          message:
            "Пожалуйста, выключите VPN и анти-рекламные плагины и попробуйте еще раз",
          type: "error",
        });

        throw new Error("user is not valid");
      }

      return token;
    }

    throw new Error("response is not resolved");
  }
);
