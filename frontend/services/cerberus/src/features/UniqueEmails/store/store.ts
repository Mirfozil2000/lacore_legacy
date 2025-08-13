import { createEvent, createStore } from "effector";

import { loadingStore } from "@/shared/store/isLoading";

import { UniqueEmailsStore, UpdateUniqueEmailsProps } from "../types";

export const $uniqueEmails = createStore<UniqueEmailsStore>({});
export const updateUniqueEmails = createEvent<UpdateUniqueEmailsProps | null>();

export const { $isDataLoading, setIsDataLoading } = loadingStore();

// Тригеррим эффект похода в бэкенд
export const loadIsEmailUnique = createEvent<string>();

$uniqueEmails.on(updateUniqueEmails, (store, props) => {
  if (!props) {
    return store;
  }

  return {
    ...store,
    [props.email]: props.unique,
  };
});
