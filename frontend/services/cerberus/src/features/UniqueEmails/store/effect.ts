import { isModelResolved } from "@lacore/transport";
import { createEffect } from "effector";

import { createNotification } from "@/features/Notification/stores/NotificationStore";

import { uniqueEmailsApi } from "../api/transport";
import { UpdateUniqueEmailsProps } from "../types";

export const loadIsEmailUniqueFx = createEffect(
  async (email: string): Promise<UpdateUniqueEmailsProps | null> => {
    const [response] = await uniqueEmailsApi.isEmailUnique(email);

    if (isModelResolved(response)) {
      return {
        email,
        unique: Boolean(response.data?.unique),
      };
    }

    createNotification({
      message:
        "Что-то пошло не так, попробуйте обновить страницу и попробовать еще раз",
      type: "error",
    });

    return null;
  }
);
