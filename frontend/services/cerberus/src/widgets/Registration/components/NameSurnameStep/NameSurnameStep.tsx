import { useUnit } from "effector-react";

import { BaseFormInput } from "@/features/BaseForm";
import { CardHeader } from "@/shared/components";

import { $registrationStore, setRegistrationFormField } from "../../store";

export const NameSurnameStep = () => {
  const store = useUnit($registrationStore);

  return (
    <div className="flex flex-col space-y-1.5 mb-4">
      <CardHeader title="Создание аккаунта" desc="Введите свое имя и фамилию" />
      <div className="flex flex-col mb-4">
        <BaseFormInput
          onChange={setRegistrationFormField}
          name="name"
          field={store.name}
          wrapperClassName="mb-2"
          placeholder="Имя"
        />

        <BaseFormInput
          onChange={setRegistrationFormField}
          name="surname"
          field={store.surname}
          placeholder="Фамилия"
        />
      </div>
    </div>
  );
};
