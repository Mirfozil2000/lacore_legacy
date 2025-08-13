import { createEvent, createStore } from "effector";

import { MONTH } from "../const";

const nowYear = String(new Date().getFullYear());
const nowMonth = new Date().getMonth();

export const $month = createStore<string>(MONTH[nowMonth].value);
export const $year = createStore<string>(nowYear);

export const setMonth = createEvent<string>();
export const setYear = createEvent<string>();

$month.on(setMonth, (_, newVal) => newVal);
$year.on(setYear, (_, newVal) => newVal);

export const clearDate = createEvent<string | undefined>();
$month.on(clearDate, () => MONTH[nowMonth].value);
$year.on(clearDate, () => nowYear);

export const $prevMonth = createStore<string>("");
export const $prevYear = createStore<string>("");

$prevMonth.on(clearDate, () => "");
$prevYear.on(clearDate, () => "");

export const applyFillters = createEvent();
