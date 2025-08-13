import { sample } from "effector";

import { verifyPhoneNumberFx } from "./effect";
import { updateVerifyPhones, verifyPhone, setIsDataLoading } from "./store";

sample({
  clock: verifyPhone,
  target: verifyPhoneNumberFx,
});

sample({
  clock: verifyPhone,
  fn: () => true,
  target: setIsDataLoading,
});

sample({
  clock: verifyPhoneNumberFx.finally,
  fn: () => false,
  target: setIsDataLoading,
});

sample({
  clock: verifyPhoneNumberFx.doneData,
  fn: (response) => {
    if ("error" in response) {
      return {
        phone: response.phone,
        verify: false,
      };
    }

    return response;
  },
  target: updateVerifyPhones,
});
