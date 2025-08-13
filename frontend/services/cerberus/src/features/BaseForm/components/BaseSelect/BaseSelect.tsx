import { FC, useCallback } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@lacore/components";

type BaseSelectProps = {
  options: { label: string; value: string }[];
  defaultOption?: number;
  field: {
    value: string;
    error?: string;
  };
  name: string;
  onChange: (arg: { name: string; value: string }) => void;
  className?: string;
  placeholder?: string;
};

export const BaseSelect: FC<BaseSelectProps> = ({
  name,
  options,
  field,
  onChange,
  className,
  placeholder,
}) => {
  const onSelectChange = useCallback(
    (value: string) => {
      onChange({
        name: name,
        value,
      });
    },
    [onChange, name]
  );

  return (
    <Select
      value={field.value ? field.value : undefined}
      onValueChange={onSelectChange}
    >
      <SelectTrigger error={Boolean(field.error)} className={className}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent position="popper">
        {options.map(({ label, value }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
