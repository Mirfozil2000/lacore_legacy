"use client";

import * as React from "react";

import { cva } from "class-variance-authority";
import { cn } from "../../utils";

const badgeVariants = cva(
    "inline-flex items-center rounded-full text-xs font-medium",
    {
        variants: {
            bgColor: {
                default: "bg-transparent",
                primary: "bg-primary ",
                secondary: "bg-secondary ",
                red: "bg-red ",
            },
            outlineColor: {
                default: "",
                primary: "border-[2px] border-primary",
                secondary: "border-[2px] border-secondary",
                red: "border-[2px] border-red",
            },
            size: {
                default: "px-3 h-8",
                sm: "h-[20px] px-2",
            },
        },
        defaultVariants: {
            bgColor: "default",
            outlineColor: "default",
            size: "default",
        },
    }
);

export interface BadgeProps {
    className?: string;
    bgColor?: "default" | "primary" | "secondary" | "red";
    outlineColor?: "default" | "primary" | "secondary" | "red";
    size?: "default" | "sm";
    children: React.ReactNode;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
    ({ children, className, size, outlineColor, bgColor }, ref) => (
        <span
            className={cn(
                badgeVariants({ outlineColor, bgColor, size, className })
            )}
            ref={ref}
        >
            {children}
        </span>
    )
);

Badge.displayName = "Badge";

export { Badge, badgeVariants };
