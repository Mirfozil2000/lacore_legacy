"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { cn } from "../../utils";
import { cva } from "class-variance-authority";
import { CheckboxIcon } from "./CheckboxIcon";
const checkboxVariants = cva(
  " flex items-center justify-center peer shrink-0 rounded-sm border-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ",
  {
    variants: {
      variant: {
        default:
          "border-black border-2 data-[state=checked]:bg-white data-[state=checked]:text-black data-[state=checked]:text-[20px]",
        pink: "border-primary  data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
      },
      size: {
        default: "h-[20px] w-[20px] ",
        small: "h-[16px] w-[16px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);
interface CheckboxProps
  extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {
  variant?: "default" | "pink";
  size?: "default" | "small";
}
const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, variant, size, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(checkboxVariants({ variant, size, className }))}
    {...props}
  >
    <CheckboxPrimitive.Indicator
      className={cn("flex items-center justify-center text-current")}
    >
      <CheckboxIcon />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
));
Checkbox.displayName = CheckboxPrimitive.Root.displayName;

export { Checkbox };
