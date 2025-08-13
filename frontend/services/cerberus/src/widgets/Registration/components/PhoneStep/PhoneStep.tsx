import { useCallback, useMemo } from "react";

import { COUNTRY_SLUG, LoaderIcon, PhoneFlagInput } from "@lacore/components";
import { useUnit } from "effector-react";

import { $isDataLoading } from "@/features/VerifyPhoneBySms";
import { CardHeader, ErrorIconWithTooltip } from "@/shared/components";

import { $registrationStore, setRegistrationFormField } from "../../store";

const showCountries = [COUNTRY_SLUG.RU];

export const PhoneStep = () => {
  const [store, isLoading] = useUnit([$registrationStore, $isDataLoading]);

  const error = useMemo(
    () => store.phoneNumber.error,
    [store.phoneNumber.error]
  );
  const phoneNumberChange = useCallback((number: string) => {
    setRegistrationFormField({
      name: "phoneNumber",
      value: number,
    });
  }, []);

  const right = useMemo(() => {
    if (isLoading) return <LoaderIcon size="16px" />;

    return <ErrorIconWithTooltip content={error} />;
  }, [isLoading, error]);

  return (
    <div className="flex flex-col space-y-1.5 mb-4">
      <CardHeader title="Номер телефона" desc="Введите ваш номер телефона" />
      <div className="flex flex-col mb-4">
        <PhoneFlagInput
          showCountries={showCountries}
          phoneCode={COUNTRY_SLUG.RU}
          disabled={isLoading}
          phoneNumber={store.phoneNumber.value}
          setPhoneNumber={phoneNumberChange}
          error={Boolean(error)}
          id="phone"
          right={right}
        />
      </div>
    </div>
  );
};
