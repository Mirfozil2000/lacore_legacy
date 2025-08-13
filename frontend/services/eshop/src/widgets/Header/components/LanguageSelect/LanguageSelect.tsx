import { FC } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@lacore/components";

import { cn } from "@/shared/utils";

const langs = ["РУ", "УЗБ"];

export const LanguageSelect: FC<{ className?: string }> = ({ className }) => (
  <Select defaultValue={"РУ"}>
    <SelectTrigger variant={"onlyText"} className={cn("w-[74px]", className)}>
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      {langs.map((value, index) => (
        <SelectItem key={index} value={value}>
          {value}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);
