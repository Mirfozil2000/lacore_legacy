import { useMemo } from "react";

import { useUnit } from "effector-react";

import { BaseFormInput } from "@/features/BaseForm";
import { $isDataLoading, $sponsors } from "@/features/VerifySponsor";
import { CardHeader } from "@/shared/components";

import { $registrationStore, setRegistrationFormField } from "../../store";

export const SponsorStep = () => {
  const [store, isLoading, sponsors] = useUnit([$registrationStore, $isDataLoading, $sponsors]);
  const sponsor = useMemo(() => store.sponsorId.value ? sponsors[store.sponsorId.value] : null, [store.sponsorId.value, sponsors]);

  return (
    <div className="flex flex-col space-y-1.5 mb-4">
      <CardHeader title="ID спонсора" desc="Введите ID спонсора, который вас пригласил, если такого нет - оставьте пустым" />
      <div className="flex flex-col mb-4">
        <BaseFormInput
          loading={isLoading}
          onChange={setRegistrationFormField}
          name="sponsorId"
          field={store.sponsorId}
          wrapperClassName="mb-2"
          placeholder="Номер спонсора"
        />
        { sponsor && (
          <div className="text-center">Ваш спонсор: <b>{sponsor}</b></div>
        )}
      </div>
    </div>
  );
};
