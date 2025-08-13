import { useCallback } from "react";

import { useUnit } from "effector-react";

import { BaseFormInput, BaseSelect } from "@/features/BaseForm";
import { CardHeader } from "@/shared/components";

import { GENDER, MONTH } from "./const";
import { $registrationStore, setRegistrationFormField } from "../../store";

export const AgeGenderStep = () => {
  const store = useUnit($registrationStore);

  const formattedDayChanger = useCallback((arg: {
    name: string,
    value: string,
  }) => {
    if (arg.value && arg.value !== '0') {
      arg.value = `${arg.value}`.padStart(2, '0');
    }
    if (arg.value.length > 2 && arg.value[0] === '0') {
      arg.value = arg.value.slice(1);
    }
  
    return setRegistrationFormField(arg);
  }, []);

  return (
    <div className="flex flex-col space-y-1.5 mb-4">
      <CardHeader
        title="Личная информация"
        desc="Укажите дату рождения и выберите пол"
      />
      <div className="flex justify-between mb-5 ali">
        <BaseFormInput
          onChange={formattedDayChanger}
          name="day"
          className="w-[90px]"
          field={store.day}
          placeholder="День"
        />

        <BaseSelect
          options={MONTH}
          field={store.month}
          name="month"
          placeholder="Месяц"
          className="w-[114px]"
          onChange={setRegistrationFormField}
        />

        <BaseFormInput
          onChange={setRegistrationFormField}
          name="year"
          field={store.year}
          className="w-[90px]"
          placeholder="Год"
        />
      </div>
      <div className="flex justify-between mb-4">
        <BaseSelect
          options={GENDER}
          field={store.gender}
          placeholder="Выберите пол"
          name="gender"
          onChange={setRegistrationFormField}
        />
      </div>
    </div>
  );
};
