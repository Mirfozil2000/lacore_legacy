"use client";

import { FC, useCallback, useMemo } from "react";

import { Button, CrossIcon } from "@lacore/components";
import { useUnit } from "effector-react";
import { usePathname, useRouter } from "next/navigation";

import { cn } from "@/shared/utils";

import { $priceFilter, clearAllFilters } from "../../store";

export const CleanAllFilters: FC = () => {
  const { push } = useRouter();
  const pathname = usePathname();

  const priceFilter = useUnit($priceFilter);
  const visible = useMemo(
    () => Boolean(priceFilter.from || priceFilter.to),
    [priceFilter]
  );

  const onClear = useCallback(() => {
    push(pathname);
    clearAllFilters();
  }, [push, pathname]);

  return (
    <div
      className={cn(
        "justify-center mt-3 transition-opacity",
        visible ? "flex" : "hidden"
      )}
    >
      <Button
        onClick={onClear}
        variant={"onlyText"}
        className="text-[#736B68]"
        rightIcon={<CrossIcon fill={"#736B68"} size="16" />}
      >
        Очистить
      </Button>
    </div>
  );
};
