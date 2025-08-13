import * as React from "react";
import { cn } from "../../utils";
import { FC } from "react";

export const TextWithBorder: FC<{ children: string; className?: string }> = ({
  children,
  className,
}) => (
  <div
    className={cn("w-full border-2 border-primary rounded-[28px]", className)}
  >
    {children}
  </div>
);
