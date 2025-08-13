import { sample } from "effector";

import {
  createNotification,
  CreateNotificationProps,
} from "@/features/Notification/stores";

import { authorizationByTokensFx } from "./effect";
import { authorizationByTokens, authUser } from "./store";

sample({
  clock: authorizationByTokens,
  target: authorizationByTokensFx,
});

sample({
  clock: authorizationByTokensFx.doneData,
  target: authUser,
});

sample({
  clock: authorizationByTokensFx.fail,
  fn: ({ error }) =>
    ({
      message: error.message,
      type: "error",
      skipIfExist: true,
    }) as CreateNotificationProps,
  target: createNotification,
});
