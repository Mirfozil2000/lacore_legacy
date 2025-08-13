"use client";

import { FC, FormEvent, useCallback, useState } from "react";

import { Input, SearchIcon } from "@lacore/components";

import { AddToCartButton } from "../AddToCart";

export const Search: FC<{ text: string }> = ({ text }) => {
  const [value, setValue] = useState("");
  const handleChangeValue = useCallback(
    (event: FormEvent<HTMLInputElement>) => setValue(event.currentTarget.value),
    []
  );

  return (
    <form className="flex flex-col gap-3">
      <h2 className="text-[30px] font-semibold max-sTablet:text-[24px] max-bPhone:text-[20px] max-sPhone:text-[18px]">
        Быстрый заказ
      </h2>
      <div className="flex gap-3">
        <Input
          left={<SearchIcon />}
          placeholder={text}
          value={value}
          onChange={handleChangeValue}
        />
        <AddToCartButton type="submit" disabled={!value} code={value}>
          <p className="mr-2 w-max">В корзину</p>
        </AddToCartButton>
      </div>
    </form>
  );
};
