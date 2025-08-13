"use client";

import { FC, useEffect, useMemo } from "react";
import React from "react";

import { ChooseCountry, PhoneInput } from "./";
import { COUNTRY_SLUG, countries } from "./consts";
import { InputProps } from "../Input";

interface PhoneFlagInputProps extends InputProps {
  phoneNumber: string;
  setPhoneNumber: (a: string) => void;
  phoneCode: string;
  setPhoneCode?: (a: string) => void;
  id?: string;
  showCountries?: COUNTRY_SLUG[];
}

export const PhoneFlagInput: FC<PhoneFlagInputProps> = ({
  phoneCode,
  setPhoneCode = () => {},
  phoneNumber,
  setPhoneNumber,
  id = "phone",
  showCountries,
  ...props
}) => {
  const shownCountries = useMemo(
    () =>
      countries?.filter(({ slug }) =>
        showCountries?.length ? showCountries?.includes(slug) : countries
      ),
    []
  );

  useEffect(() => {
    const mask = countries.find((contry) => phoneCode === contry.slug)?.mask;
    if (!phoneNumber && mask) {
      setPhoneNumber(mask);
    }
  }, []);

  return (
    <div className="flex w-full">
      <PhoneInput
        left={
          <ChooseCountry
            disabled={props.disabled}
            countries={shownCountries}
            phoneCode={phoneCode}
            setPhoneCode={setPhoneCode}
          />
        }
        wrapperClassName={"px-[4px] py-[4px] pr-3"}
        mask={countries.find((contry) => phoneCode === contry.slug)?.mask || ""}
        value={phoneNumber}
        changeValue={(value: string) => setPhoneNumber(value)}
        id={id}
        {...props}
      />
    </div>
  );
};
