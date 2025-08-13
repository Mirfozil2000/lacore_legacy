import React from "react";

export interface InputProps
    extends React.InputHTMLAttributes<HTMLInputElement> {
    wrapperClassName?: string;
    label?: string;
    disabled?: boolean;
    left?: React.ReactNode;
    right?: React.ReactNode;
    error?: boolean;
}
