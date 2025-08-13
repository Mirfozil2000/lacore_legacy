import { FC } from "react";

export const SeriesBlock: FC<{ series: string }> = ({ series }) => (
  <span className="flex">
    <p className="text-sm text-[#736B68] mr-2">Серия:</p>
    <p className="text-sm font-medium text-[#372D28]">{series}</p>
  </span>
);
