import { FC, ReactNode } from "react";
import React from "react";

import { cn } from "../../../utils";

export const IconWrapper: FC<{ className?: string; children: ReactNode }> = ({
  className = "",
  children,
}) =>
  className ? (
    <span className={cn(className, "flex items-center")}>{children}</span>
  ) : (
    children
  );
