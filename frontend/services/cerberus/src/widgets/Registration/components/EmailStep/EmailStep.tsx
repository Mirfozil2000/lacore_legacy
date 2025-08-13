import { useUnit } from "effector-react";

import { BaseFormInput } from "@/features/BaseForm";
import { $isDataLoading } from "@/features/UniqueEmails";
import { CardHeader } from "@/shared/components";

import { $registrationStore, setRegistrationFormField } from "../../store";

export const EmailStep = () => {
  const [store, isEmailUniqueLoading] = useUnit([
    $registrationStore,
    $isDataLoading,
  ]);

  return (
    <div className="flex flex-col space-y-1.5 mb-4">
      <CardHeader
        title="Электронная почта"
        desc="Введите адрес электронной почты"
      />
      <div className="flex flex-col mb-4">
        <BaseFormInput
          onChange={setRegistrationFormField}
          name="email"
          field={store.email}
          placeholder="Ваш @email"
          loading={isEmailUniqueLoading}
        />
      </div>
    </div>
  );
};
