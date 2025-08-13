import { createEvent, createStore } from "effector";

export const loadingStore = () => {
  const $isDataLoading = createStore<boolean>(false);
  const setIsDataLoading = createEvent<boolean>();
  const setIsDataLoaded = createEvent();

  $isDataLoading.on(setIsDataLoading, (_, value) => value);
  $isDataLoading.on(setIsDataLoaded, () => false);

  return {
    $isDataLoading,
    setIsDataLoading,
    setIsDataLoaded,
  };
};
