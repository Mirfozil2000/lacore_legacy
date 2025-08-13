"use client";

import * as React from "react";

import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none ",
  {
    variants: {
      variant: {
        default:
          "bg-primary border-[2px] border-primary rounded-full text-[#372D28] hover:bg-tertiary hover:border-tertiary active:bg-primary active:border-tertiary disabled:text-[#736B68] disabled:bg-[#FFFAF8] disabled:border-transparent",
        outline:
          "bg-white border-[2px] border-primary rounded-full hover:bg-tertiary hover:border-tertiary active:bg-primary active:border-[2px] active:border-tertiary disabled:opacity-[30%]",
        ghost:
          "rounded-full border-[2px] border-transparent hover:bg-tertiary hover:border-tertiary active:bg-primary  active:border-tertiary disabled:opacity-[30%]",
        onlyText:
          "outline-none bg-transparent border-transparent hover:text-tertiary active:text-primary active:underline disabled:opacity-[30%]",
      },
      hover: {
        default: "",
        underline: "hover:underline",
      },
      size: {
        default: "px-4 py-2 h-[40px]",
        sm: "h-8 rounded-full px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
      alignItems: {
        default: "",
        between: "justify-between",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  alignItems?: "between";
  hover?: "underline";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      leftIcon = <></>,
      rightIcon = <></>,
      alignItems,

      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className, alignItems }))}
        ref={ref}
        {...props}
      >
        {leftIcon}
        {props.children}
        {rightIcon}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
