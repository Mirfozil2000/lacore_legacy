"use client";

import { FC, FormEvent, useCallback, useEffect, useMemo } from "react";

import {
  Button,
  Input,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@lacore/components";
import { useUnit } from "effector-react";

import { MONTH } from "./const";
import {
  $month,
  $prevMonth,
  $prevYear,
  $year,
  applyFillters,
  clearDate,
  setMonth,
  setYear,
} from "./store";

export const FilterByDataInPersonal: FC = () => {
  const [month, year, prevMonth, prevYear] = useUnit([
    $month,
    $year,
    $prevMonth,
    $prevYear,
  ]);
  const nowYear = String(new Date().getFullYear());

  const isDisabled = useMemo(
    () =>
      (prevMonth !== month || prevYear !== year) &&
      +year <= +nowYear &&
      +year >= 2018,
    [prevMonth, prevYear, month, year, nowYear]
  );

  const changeYear = useCallback(
    (event: FormEvent<HTMLInputElement>) => setYear(event.currentTarget.value),
    []
  );
  const changeMonth = useCallback((value: string) => setMonth(value), []);

  const clear = useCallback(() => {
    clearDate("without_filters");
  }, []);

  const applyHandler = useCallback(() => applyFillters(), []);

  useEffect(() => clear(), [clear]);

  return (
    <div className="flex flex-row gap-2 w-full max-mbPhone:flex-col">
      <div className="flex gap-[8px] items-center">
        <Select value={month} onValueChange={changeMonth}>
          <SelectTrigger className="w-[130px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {MONTH.map((elem) => (
                <SelectItem key={elem.value} value={elem.value}>
                  {elem.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Input
          className="w-[72px]"
          value={year}
          placeholder="Дата"
          onChange={changeYear}
        />
      </div>
      <div className="flex justify-between w-full">
        <Button
          className=" p-0 mbPhone:ml-2"
          variant="onlyText"
          disabled={!isDisabled}
          onClick={applyHandler}
        >
          Применить
        </Button>

        <Button className="p-0" variant="onlyText" onClick={clear}>
          Очистить
        </Button>
      </div>
    </div>
  );
};
