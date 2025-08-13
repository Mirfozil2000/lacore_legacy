import { BaseErrorResponse, isModelResolved } from "@lacore/transport";
import { createEffect } from "effector";

import { ARGUMENT_INVALID } from "@/entities/api/errors";
import { createNotification } from "@/features/Notification/stores/NotificationStore";
import { phoneStringToNumber } from "@/widgets/Registration/utils";

import { verifyPhoneApi } from "../api/transport";
import { UpdateVerifiedPhones, VerfiyPhoneError } from "../types";

export const verifyPhoneNumberFx = createEffect(
  async (phone: string): Promise<UpdateVerifiedPhones | VerfiyPhoneError> => {
    const [response] = await verifyPhoneApi.verifyPhoneNumber(phoneStringToNumber(`7${phone}`));

    if (isModelResolved(response)) {
      if (!response.data?.unique) {
        createNotification({
          message: "Телефон уже зарегистрирован",
          type: "error",
        });
      }

      return {
        phone,
        verify: Boolean(response.data?.unique),
      };
    }

    const code = (response as BaseErrorResponse)?.error?.code;

    if (code === ARGUMENT_INVALID) {
      createNotification({
        message: "Неверный формат номера телефона",
        type: "error",
      });
    } else {
      createNotification({
        message:
          "Что-то пошло не так, попробуйте обновить страницу и попробовать еще раз",
        type: "error",
      });
    }

    return {
      phone,
      error: code,
    };
  }
);
