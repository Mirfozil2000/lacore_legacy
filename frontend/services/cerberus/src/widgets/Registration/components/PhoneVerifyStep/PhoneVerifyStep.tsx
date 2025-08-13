import { useMemo } from "react";

import { useUnit } from "effector-react";

import { BaseFormInput } from "@/features/BaseForm";
import { $isDataLoading } from "@/features/VerifyPhoneBySms";
import { CardHeader } from "@/shared/components";

import { $registrationStore, setRegistrationFormField } from "../../store";

export const PhoneVerifyStep = () => {
  const [store, isLoading] = useUnit([$registrationStore, $isDataLoading]);
  const phoneNumber = useMemo(
    () => store.phoneNumber.value,
    [store.phoneNumber.value]
  );

  return (
    <div className="flex flex-col space-y-1.5 mb-4">
      <CardHeader title="Подтверждение" desc="Введите код из смс">
        <p className="text-sm text-center">{phoneNumber}</p>
      </CardHeader>
      <div className="flex flex-col mb-4">
        <BaseFormInput
          onChange={setRegistrationFormField}
          name="verifyCode"
          field={store.verifyCode}
          placeholder="Код из смс"
          loading={isLoading}
        />

        <p className="text-sm text-center mt-4 text-gray-300">
          Прислать код повторно через 0:45
        </p>
      </div>
    </div>
  );
};
