import { FC } from "react";

import { PointsIcon } from "@lacore/components";

import { cn } from "@/shared/utils";

import styles from "./PointsforPurchanse.module.css";

export const PointsforPurchanse: FC<{ points: number }> = ({ points }) => (
  <div className="flex items-center">
    <PointsIcon />
    <p
      className={cn(
        "text-xs font-medium ml-[2px] leading-5",
        styles.pointsLineHeight
      )}
    >{`${points} ББ`}</p>
  </div>
);
