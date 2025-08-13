"use client";

import { FC, FormEvent, KeyboardEvent, useCallback, useRef } from "react";
import React from "react";

import { HandlerProps } from "./types";
import { Input } from "../Input";
import { InputProps } from "../Input/types";

type handleChangeInput = FormEvent<HTMLInputElement> | null;

interface HandleChange {
  e?: handleChangeInput;
  string?: string;
  inputMask: string;
}

interface PhoneInputProps extends InputProps {
  changeValue: (a: string) => void;
  mask: string;
  id: string;
}

export const PhoneInput: FC<PhoneInputProps> = ({
  changeValue,
  mask,
  ...props
}) => {
  const phoneMask = useCallback((value: string, inputMask: string) => {
    if (!value?.includes("_") && value.length === inputMask.length)
      return value;
    if (value.length > inputMask.length + 1) return value?.slice(-1);

    const preparedValue = value?.replace(/\D/g, "");
    let result = inputMask;
    preparedValue?.split("").forEach((num) => {
      result = result.replace(/_{1}/, num);
    });
    return result;
  }, []);

  const handleChange = useCallback(
    ({ e, string, inputMask }: HandleChange) => {
      const text = string || e?.currentTarget.value || "";
      changeValue(phoneMask(text, inputMask) || "");
    },
    [changeValue, phoneMask]
  );

  const inputElem = useRef<HTMLInputElement>(null);

  const ArrowLeftHandler = useCallback(({ caretPos, input }: HandlerProps) => {
    let newPosition = caretPos - 1;
    if (input.value?.[caretPos - 1] === " ") newPosition -= 1;
    if (input.value?.[caretPos - 2] === ")") newPosition -= 1;
    if (input.value?.[caretPos - 1] === "(") newPosition += 1;

    return newPosition;
  }, []);

  const BackspaceHandler = useCallback(
    ({ caretPos, input }: HandlerProps) => {
      let newPosition = caretPos - 1;
      if (input.value?.[caretPos - 1] === " ") {
        const deleteBrace = input.value?.[caretPos - 2] === ")";

        const dopDeletedSymbol = input.value
          .split("")
          ?.map((el, id) =>
            (
              deleteBrace
                ? id === caretPos - 2 || id === caretPos - 3
                : id === caretPos - 2
            )
              ? ""
              : el
          )
          ?.join("");

        handleChange({
          string: dopDeletedSymbol,
          inputMask: input.getAttribute("custom-mask") || "",
        });
        newPosition = caretPos - (deleteBrace ? 3 : 2);
      }

      if (input.value?.[newPosition - 1] === " ") newPosition -= 1;
      if (input.value?.[newPosition - 1] === ")") newPosition -= 1;
      if (input.value?.[newPosition] === "(") newPosition += 1;
      return newPosition;
    },
    [handleChange]
  );

  const DeleteHandler = useCallback(
    ({ caretPos, input }: HandlerProps) => {
      let newPosition = caretPos;
      if (input.value?.[newPosition] === ")") {
        const dopDeletedSymbol = input.value
          .split("")
          ?.map((el, id) => (id === caretPos + 2 ? "" : el))
          ?.join("");

        handleChange({
          string: dopDeletedSymbol,
          inputMask: input.getAttribute("custom-mask") || "",
        });
        newPosition = caretPos + 2;
      }
      return newPosition;
    },
    [handleChange]
  );

  const DigitHandler = useCallback(({ caretPos, input }: HandlerProps) => {
    const prevValueLastNumberInd = input.value?.split("_")?.[0]?.length;
    let newPosition = 0;

    const isReady = prevValueLastNumberInd >= input.value?.length;
    if (isReady || (!isReady && caretPos < prevValueLastNumberInd)) {
      newPosition = caretPos + 1;
    } else if (!isReady && caretPos >= prevValueLastNumberInd) {
      newPosition = prevValueLastNumberInd + 1;
    }

    if (input.value?.[newPosition - 1] === "(") newPosition += 1;
    if (input.value?.[newPosition] === " ") newPosition += 1;
    if (input.value?.[newPosition] === ")") newPosition += 2;

    return newPosition;
  }, []);

  const changeCaretPos = useCallback(
    (e: KeyboardEvent) => {
      const input = inputElem.current;

      if (input) {
        const target = e?.target as HTMLInputElement;
        const caretPos = target?.selectionStart || 0;
        let newPosition = 0;
        let newEndPosition = 0;

        if (e.code === "ArrowLeft") {
          newPosition = ArrowLeftHandler({ caretPos, input });
        } else if (e.code === "Backspace") {
          newPosition = BackspaceHandler({ caretPos, input });
        } else if (e.code === "Delete") {
          newPosition = DeleteHandler({ caretPos, input });
        } else if (e.code === "ArrowRight") {
          newPosition = caretPos + 1;
          if (input.value?.[newPosition] === " ") newPosition += 1;
        } else if (e.code?.includes("Digit")) {
          newPosition = DigitHandler({ caretPos, input });
        } else if (e.code === "KeyA" && e.ctrlKey) {
          newEndPosition = input.value.length;
        } else {
          newPosition = caretPos;
        }

        setTimeout(() => {
          input.setSelectionRange(newPosition, newEndPosition || newPosition);
        }, 10);
      }
    },
    [ArrowLeftHandler, BackspaceHandler, DigitHandler, DeleteHandler]
  );

  return (
    <Input
      {...props}
      ref={inputElem}
      custom-mask={mask}
      onChange={(evt: FormEvent<HTMLInputElement>) =>
        handleChange({ e: evt, inputMask: mask })
      }
      onKeyDown={changeCaretPos}
    />
  );
};
