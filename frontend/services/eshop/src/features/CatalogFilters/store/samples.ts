import { sample } from "effector";

import { changePriceFilter, clearAllFilters, filtersWasChanged, submitPriceFilterForm } from "./store";

sample({
  clock: submitPriceFilterForm,
  target: changePriceFilter,
});

sample({
  clock: clearAllFilters,
  fn: () => ({ from: undefined, to: undefined }),
  target: [changePriceFilter, filtersWasChanged],
});

sample({
  clock: [submitPriceFilterForm], // changeCodeFilter, etc
  target: filtersWasChanged,
});
