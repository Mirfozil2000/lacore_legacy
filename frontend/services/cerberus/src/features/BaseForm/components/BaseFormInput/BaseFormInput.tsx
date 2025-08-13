import { FC, FormEvent, useCallback, useMemo } from "react";

import { Input, LoaderIcon } from "@lacore/components";

import { ErrorIconWithTooltip } from "@/shared/components";

type BaseFormInputProps = {
  onChange: (arg: { name: string; value: string }) => void;
  field: {
    value: string;
    error?: string;
  };
  name: string;
  placeholder: string;
  wrapperClassName?: string;
  className?: string;
  type?: string;
  loading?: boolean;
};

export const BaseFormInput: FC<BaseFormInputProps> = ({
  onChange,
  field,
  name,
  wrapperClassName,
  placeholder,
  type,
  className,
  loading,
}) => {
  const onInputChange = useCallback(
    (evt: FormEvent<HTMLInputElement>) => {
      onChange({
        name: name,
        value: evt.currentTarget.value,
      });
    },
    [onChange, name]
  );

  const right = useMemo(() => {
    if (loading) {
      return <LoaderIcon size="16px" />;
    }

    return <ErrorIconWithTooltip content={field?.error} />;
  }, [loading, field?.error]);

  return (
    <Input
      wrapperClassName={wrapperClassName}
      className={className}
      placeholder={placeholder}
      value={field.value}
      onChange={onInputChange}
      disabled={loading}
      error={Boolean(field.error)}
      type={type}
      right={right}
    />
  );
};
