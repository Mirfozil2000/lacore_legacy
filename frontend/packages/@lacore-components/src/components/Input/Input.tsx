"use client";

import * as React from "react";

import styles from "./Input.module.css";
import { InputProps } from "./types";
import { cn } from "../../utils";
import { CloseEyeIcon, OpenEyeIcon } from "../Icons";
import { Label } from "../Label";

type TypePasswordProps = {
  visible: boolean;
  setVisible: (v: boolean) => unknown;
  wasError: boolean;
};

const TypePassword: React.FC<TypePasswordProps> = ({
  visible,
  setVisible,
  wasError,
}) => {
  const toggleVisible = React.useCallback(
    () => setVisible(!visible),
    [visible, setVisible]
  );
  const classes = cn("cursor-pointer", wasError && "fill-red");

  const eyeComponent = React.useMemo(
    () =>
      visible ? (
        <CloseEyeIcon className={classes} onClick={toggleVisible} />
      ) : (
        <OpenEyeIcon className={classes} onClick={toggleVisible} />
      ),
    [visible, classes, toggleVisible]
  );

  return eyeComponent;
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      wrapperClassName,
      label,
      disabled,
      type,
      left = null,
      right = null,
      error = false,
      ...props
    },
    ref
  ) => {
    const [visible, setVisible] = React.useState(false);

    const labelClasses = cn(styles.label, disabled && styles.disabledLabel);
    const wrapperClasses = cn(
      "px-4 py-2 cursor-text border-[2px] w-full flex",
      styles.inputWrapper,
      // disabled && styles.disabledInputWrapper,
      error && styles.errorInputWrapper,
      wrapperClassName,
      className
    );
    const inputClasses = cn(styles.input, className, "pl-[2px]", disabled && styles.disabledInput);

    const typePasswordMemo = React.useMemo(
      () =>
        type === "password" && (
          <TypePassword
            wasError={true}
            visible={visible}
            setVisible={setVisible}
          />
        ),
      [type, visible, setVisible]
    );

    return (
      <>
        {label && <Label className={labelClasses}>{label}</Label>}
        <label className={wrapperClasses}>
          <span className="w-full flex items-center">
            {left}
            <input
              disabled={disabled}
              type={type === "password" && visible ? "text" : type}
              className={inputClasses}
              ref={ref}
              {...props}
            />
            {typePasswordMemo}
            {right}
          </span>
        </label>
      </>
    );
  }
);

Input.displayName = "Input";

export { Input };
