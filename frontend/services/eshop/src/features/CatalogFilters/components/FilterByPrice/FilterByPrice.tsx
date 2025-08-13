"use client";

import {
  ChangeEvent,
  FC,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { Button, Input } from "@lacore/components";
import { useUnit } from "effector-react";
import { usePathname, useRouter } from "next/navigation";

import { cn } from "@/shared/utils";

import styles from "./FilterByPrice.module.css";
import { $priceFilter, submitPriceFilterForm } from "../../store";

export const FilterByPrice: FC = () => {
  const filterPrice = useUnit($priceFilter);
  const { push } = useRouter();
  const pathname = usePathname();

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const changePriceFromHandler = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      setFrom(e.target.value);
    },
    []
  );

  const changePriceToHandler = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      setTo(e.target.value);
    },
    []
  );

  const isPriceChanged = useMemo(
    () => from !== (filterPrice.from || "") || to !== (filterPrice.to || ""),
    [from, to, filterPrice.from, filterPrice.to]
  );

  const submit = useCallback(() => {
    let link = pathname;

    if (from !== "" && to !== "") {
      link += "?priceFrom=" + from + "&priceTo=" + to;
    } else if (from !== "" && to === "") {
      link += "?priceFrom=" + from;
    } else if (from === "" && to !== "") {
      link += "?priceTo=" + to;
    }
    push(link);
    submitPriceFilterForm({ from, to });
  }, [from, to, pathname, push]);

  useEffect(() => {
    setFrom(filterPrice.from || "");
    setTo(filterPrice.to || "");
  }, [filterPrice.from, filterPrice.to]);

  return (
    <>
      <p className="text-base mb-3">Укажите ценовой диапазон</p>
      <div className="flex items-center">
        <Input
          className={cn("bg-white", styles.numberInput)}
          value={from}
          onChange={changePriceFromHandler}
          type="number"
          placeholder="От"
        />
        <p className="m-1">-</p>
        <Input
          className={cn("bg-white", styles.numberInput)}
          value={to}
          onChange={changePriceToHandler}
          type="number"
          placeholder="До"
        />
      </div>
      <div className="w-full flex justify-end">
        <Button onClick={submit} disabled={!isPriceChanged} className="mt-3">
          Применить
        </Button>
      </div>
    </>
  );
};
