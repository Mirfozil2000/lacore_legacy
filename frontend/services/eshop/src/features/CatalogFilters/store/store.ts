import { createEvent, createStore } from "effector";

type PriceFilterStore = {
  from?: string;
  to?: string;
}

/**
 * Price filter
 */
export const $priceFilter = createStore<PriceFilterStore>({});
export const changePriceFilter = createEvent<PriceFilterStore>();
export const submitPriceFilterForm = createEvent<PriceFilterStore>();

$priceFilter.on(changePriceFilter, (store, filter) => ({
  ...store,
  ...filter,
}));

/**
 * External
 */
export const clearAllFilters = createEvent();
export const filtersWasChanged = createEvent();
