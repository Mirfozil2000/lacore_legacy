import { useCallback, useState } from "react";
import React from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectProps,
  SelectTrigger,
  SelectValue,
} from "./Select";
import { countries } from "../PhoneInput/consts";

export default {
  title: "Select",
  component: Select,
  parameters: {
    controls: { expanded: true },
  },
};

export const Base = (args: SelectProps) => {
  const [phoneCode, setPhoneCode] = useState("1");
  const chosenPhone = countries.find((contry) => phoneCode === contry.value);
  const [open, change] = useState(false);
  const onChange = useCallback((v: boolean) => {
    change(v);
    console.log("v => ", v);
  }, []);

  return (
    <div className="w-[500px]">
      <Select
        onOpenChange={onChange}
        onValueChange={setPhoneCode}
        defaultValue={phoneCode}
      >
        <SelectTrigger {...args} isOpen={open}>
          <SelectValue>
            <span className="text-[12px] flex">
              {chosenPhone?.flag}
              {chosenPhone?.code}
            </span>
          </SelectValue>
        </SelectTrigger>
        <SelectContent position="popper">
          {countries.map(({ value, label, flag }) => (
            <SelectItem key={value} value={value}>
              <span className="text-[12px] flex">
                {flag} {label}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

Base.args = {
  variant: "filled",
  size: "sm",
};
