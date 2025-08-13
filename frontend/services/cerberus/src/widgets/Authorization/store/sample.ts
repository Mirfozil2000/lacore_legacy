import { sample } from "effector";
import { and } from "patronum";

import { authorizationByTokens } from "@/entities/user/store";

import { tryAuthFx } from "./effects";
import {
  $isAuthFormValid,
  submitForm,
  $authorizationStore,
  validateAuthFields,
} from "./store";

sample({
  clock: submitForm,
  target: validateAuthFields,
});

sample({
  clock: submitForm,
  filter: and($isAuthFormValid),
  source: $authorizationStore,
  fn: (form) => ({
    login: form.login.value,
    password: form.password.value,
  }),
  target: tryAuthFx,
});

sample({
  clock: tryAuthFx.doneData,
  target: authorizationByTokens,
});
