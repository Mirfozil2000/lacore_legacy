import { sample } from "effector";

import { loadIsEmailUniqueFx } from "./effect";
import {
  loadIsEmailUnique,
  updateUniqueEmails,
  setIsDataLoading,
} from "./store";

sample({
  clock: loadIsEmailUnique,
  target: loadIsEmailUniqueFx,
});

sample({
  clock: loadIsEmailUnique,
  fn: () => true,
  target: setIsDataLoading,
});

sample({
  clock: loadIsEmailUniqueFx.finally,
  fn: () => false,
  target: setIsDataLoading,
});

sample({
  clock: loadIsEmailUniqueFx.doneData,
  filter: (props) => props !== null,
  target: updateUniqueEmails,
});
