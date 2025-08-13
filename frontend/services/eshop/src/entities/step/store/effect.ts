import { isModelRejected, isModelResolved } from "@lacore/transport";
import { createEffect } from "effector";

import { CurrencySlug } from "@/entities/currency";
import {
  ErrorArgs,
  translateError,
  TranslationError,
} from "@/shared/translate/translateError";

import { stepsApi } from "../api/api";
import { Step } from "../types";

type StepsResponse = {
  code: string;
  bonusPrice: number;
  step: number;
  stepsItems: [];
  price: {
    retailPrice: number;
    distributorPrice: number;
    currencySlug: CurrencySlug;
  };
};

export const getStepsFx = createEffect(async () => {
  const [response] = await stepsApi.loadSteps();

  if (isModelResolved(response)) {
    const dbResponse = response.data?.steps as StepsResponse[];

    const resArray = dbResponse?.map((elem) => ({
      ...elem,
      items: elem.stepsItems,
    }));

    const result = [];
    for (let i = 0; i < resArray.length; i += 3) {
      result.push(resArray.slice(i, i + 3));
    }
    return result;
  } else {
    if (isModelRejected(response)) {
      const error = response.error as ErrorArgs;
      throw new TranslationError(translateError(error));
    }
    throw new Error("Возникла неизвестная ошибка, перезагрузите страницу");
  }
});

export const getStepFx = createEffect(async (): Promise<Step> => {
  const [response] = await stepsApi.loadStepByCode();

  if (isModelResolved(response)) {
    const dbResponse = response.data as StepsResponse;
    return { ...dbResponse, items: dbResponse.stepsItems };
  } else {
    if (isModelRejected(response)) {
      const error = response.error as ErrorArgs;
      throw new TranslationError(translateError(error));
    }
    throw new Error("Возникла неизвестная ошибка, перезагрузите страницу");
  }
});
