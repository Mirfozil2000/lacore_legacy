import { isModelResolved } from "@lacore/transport";
import { createEffect } from "effector";

import { createNotification } from "@/features/Notification/stores/NotificationStore";

import { verifySponsorApi } from "../api/transport";
import { UpdateSponsorProps } from "../types";

export const loadSponsorByUidFx = createEffect(
  async (uid: string): Promise<UpdateSponsorProps | null> => {
    const [response] = await verifySponsorApi.verifySponsor(uid);

    if (isModelResolved(response)) {
      return {
        uid,
        fullName: (response.data?.full_name as string) || undefined,
        exist: Boolean(response.data?.exist),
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
