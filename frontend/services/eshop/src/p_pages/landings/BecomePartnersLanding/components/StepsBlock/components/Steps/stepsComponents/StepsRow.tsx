import { FC, useMemo } from "react";

import { Step } from "@/entities/step";

import { StepsCard } from "./StepsCard";

export const StepsRow: FC<{ row: Step[]; id: number; isLoading?: boolean }> = ({
  row,
  id,
}) => {
  const renderedRow = useMemo(
    () => (id === 1 ? [...row].reverse() : row),
    [id, row]
  );

  return (
    <>
      <div className="grid grid-cols-3 gap-x-[90px] sTablet:gap-x-[100px]">
        {renderedRow?.map((el, index) => (
          <StepsCard step={el} key={String(id) + String(index)} />
        ))}
      </div>
    </>
  );
};
