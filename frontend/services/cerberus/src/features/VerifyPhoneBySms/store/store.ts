import { createEvent, createStore } from "effector";

import { loadingStore } from "@/shared/store/isLoading";

import {
  VerifiedPhones,
  UpdateVerifiedPhones,
} from "../types";

export const $verifiedPhones = createStore<VerifiedPhones>({});
export const updateVerifyPhones = createEvent<UpdateVerifiedPhones>();

$verifiedPhones.on(updateVerifyPhones, (store, { phone, verify }) => {
  if (verify === undefined || !phone || typeof verify !== 'boolean') {
    return store;
  }

  return {
    ...store,
    [phone]: verify,
  };
});

export const verifyPhone = createEvent<string>();

export const { $isDataLoading, setIsDataLoading } = loadingStore();
