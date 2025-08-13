import { sample } from "effector";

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
