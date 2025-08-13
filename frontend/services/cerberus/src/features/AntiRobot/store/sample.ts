import { sample } from "effector";

import {
  getClientRecaptchaTokenFx,
  verifyActivityByRecaptchaFx,
} from "./effect";
import {
  $isDataLoading,
  getClientRecaptchaToken,
  setIsDataLoaded,
  setIsDataLoading,
  setWasError,
  setWasNotError,
} from "./store";

sample({
  clock: getClientRecaptchaToken,
  source: $isDataLoading,
  filter: (isDataLoading) => !isDataLoading,
  fn: (_, props) => props,
  target: getClientRecaptchaTokenFx,
});

sample({
  clock: getClientRecaptchaToken,
  fn: () => true,
  target: setIsDataLoading,
});

sample({
  clock: getClientRecaptchaTokenFx.doneData,
  target: verifyActivityByRecaptchaFx,
});
sample({
  clock: getClientRecaptchaTokenFx.failData,
  target: [setIsDataLoaded, setWasError],
});

sample({
  clock: verifyActivityByRecaptchaFx.doneData,
  target: [setIsDataLoaded, setWasNotError],
});
sample({
  clock: verifyActivityByRecaptchaFx.failData,
  target: [setIsDataLoaded, setWasError],
});
