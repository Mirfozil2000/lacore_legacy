import { sample } from "effector";

import {
  loadFullItemByCode,
  loadFullItemByCodeComplete,
} from "@/features/LoadItemByCode/store";

import { setItemCode } from "./store";

sample({
  clock: loadFullItemByCode,
  fn: () => "",
  target: setItemCode,
});

sample({
  clock: loadFullItemByCodeComplete,
  target: setItemCode,
});
