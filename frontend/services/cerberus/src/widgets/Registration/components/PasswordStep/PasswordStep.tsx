import { useUnit } from "effector-react";

import { BaseFormInput } from "@/features/BaseForm";
import { CardHeader } from "@/shared/components";

import { $registrationStore, setRegistrationFormField } from "../../store";

export const PasswordStep = () => {
  const store = useUnit($registrationStore);

  return (
    <div className="flex flex-col space-y-1.5 mb-4">
      <CardHeader title="Пароль" desc="Установите пароль для вашего аккаунта" />
      <div className="flex flex-col mb-4">
        <BaseFormInput
          wrapperClassName="mb-4"
          onChange={setRegistrationFormField}
          name="password"
          type="password"
          field={store.password}
          placeholder="Ваш пароль"
        />

        <BaseFormInput
          onChange={setRegistrationFormField}
          name="confirmPassword"
          type="password"
          field={store.confirmPassword}
          placeholder="Повторите пароль"
        />
      </div>
    </div>
  );
};
