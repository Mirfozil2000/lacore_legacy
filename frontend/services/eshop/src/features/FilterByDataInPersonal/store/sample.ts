import { sample } from "effector";

import { $month, $prevMonth, $prevYear, $year, applyFillters } from "./store";

sample({
  clock: applyFillters,
  source: $month,
  target: $prevMonth,
});

sample({
  clock: applyFillters,
  source: $year,
  target: $prevYear,
});
