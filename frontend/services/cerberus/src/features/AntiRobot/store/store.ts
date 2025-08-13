import { createEvent, createStore } from "effector";

import { loadingStore } from "@/shared/store/isLoading";

import { ExecuteGoogleRecaptcha } from "../types";

export const getClientRecaptchaToken = createEvent<ExecuteGoogleRecaptcha>();

export const { $isDataLoading, setIsDataLoading, setIsDataLoaded } = loadingStore();

export const $wasError = createStore<boolean>(false);
export const setWasError = createEvent();
export const setWasNotError = createEvent();

$wasError.on(setWasError, () => true);
$wasError.on(setWasNotError, () => false);
