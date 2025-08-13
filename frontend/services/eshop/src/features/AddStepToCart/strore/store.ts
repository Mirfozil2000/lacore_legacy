import { createEvent, createStore } from "effector";

import { StepItem } from "@/entities/step";

export const $chosenStepItemsByGroupId = createStore<Record<string, StepItem>>(
  {}
);

export const selectItemToStep = createEvent<Record<string, StepItem>>();

$chosenStepItemsByGroupId.on(selectItemToStep, (newValue, store) => ({
  ...store,
  ...newValue,
}));
