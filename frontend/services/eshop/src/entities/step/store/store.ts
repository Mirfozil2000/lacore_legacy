import { createEvent, createStore } from "effector";

import { LandingStepsArray, Step } from "../types";

export const $steps = createStore<LandingStepsArray>([]);
export const $stepsIsLoading = createStore(false);

export const loadSteps = createEvent();

export const $step = createStore<Step | null>(null);
export const $stepIsLoading = createStore(false);

export const loadStep = createEvent();

