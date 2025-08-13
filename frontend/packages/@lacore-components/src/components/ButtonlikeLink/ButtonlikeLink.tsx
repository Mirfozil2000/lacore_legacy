import { FC, ReactNode } from "react";
import React from "react";

import { cva } from "class-variance-authority";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { cn } from "../../utils";

interface ButtonlikeLinkProps {
  href: string;
  target?: string;
  children: ReactNode;
  variant?: "outline";
  size?: "default";
  className?: string;
}

const buttonlikeLinkVariants = cva("block w-full", {
  variants: {
    variant: {
      outline:
        "bg-white border-[2px] border-primary rounded-[25px] hover:bg-primary hover:border-primary active:bg-primary active:border-[2px] active:border-tertiary disabled:opacity-[30%]",
    },
    size: {
      default: "pl-4 pr-2 py-3",
    },
  },
  defaultVariants: {
    variant: "outline",
    size: "default",
  },
});

export const ButtonlikeLink: FC<ButtonlikeLinkProps> = ({
  href,
  target = "_blank",
  children,
  variant,
  size,
  className = "",
}) => (
  <Link
    passHref
    href={href}
    target={target}
    className={cn(buttonlikeLinkVariants({ variant, size, className }))}
  >
    <div className="flex items-center justify-between">
      {children}
      <div className="min-w-10 w-10 h-10 bg-white rounded-full flex items-center justify-center mr-1">
        <ChevronRight size={"16"} />
      </div>
    </div>
  </Link>
);
