"use client";

import { FC, useMemo } from "react";
import React from "react";

import { CountryCode } from "./consts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../Select";
import { cn } from "../../utils";

interface ChooseCountryProps {
  phoneCode: string;
  setPhoneCode: (a: string) => void;
  countries: CountryCode[];
  disabled?: boolean;
}

export const ChooseCountry: FC<ChooseCountryProps> = ({
  setPhoneCode,
  phoneCode,
  countries,
  disabled,
}) => {
  const chosenPhone = useMemo(
    () => countries.find((contry) => phoneCode === contry.slug),
    [phoneCode]
  );

  return countries.length > 1 ? (
    <Select
      disabled={disabled}
      onValueChange={setPhoneCode}
      defaultValue={phoneCode}
    >
      <SelectTrigger className="w-[92px] h-[28px] rounded-[25px] mr-4 bg-primary hover:bg-tertiary border-none focus:ring-transparent active:border-2 active:border-tertiary outline-none">
        <SelectValue>
          <span className="text-[12px] flex">
            {chosenPhone?.flag}
            {chosenPhone?.code}
          </span>
        </SelectValue>
      </SelectTrigger>
      <SelectContent position="popper">
        {countries.map(({ value, label, flag }) => (
          <SelectItem key={value} value={value}>
            <span className="text-[12px] flex">
              {flag} {label}
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ) : (
    <div
      className={cn(
        "w-[84px] h-[28px] rounded-[25px] mr-4 bg-primary hover:bg-tertiary border-none focus:ring-transparent active:border-2 active:border-tertiary outline-none",
        disabled && "cursor-not-allowed opacity-[30%]"
      )}
    >
      <div className="text-[12px] w-full h-full flex justify-center items-center">
        {chosenPhone?.flag}
        {chosenPhone?.code}
      </div>
    </div>
  );
};
