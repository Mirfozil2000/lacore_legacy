import { sample } from "effector";
import { and } from "patronum";

import { ARGUMENT_INVALID } from "@/entities/api/errors";
import { authorizationByTokens } from "@/entities/user/store";
import { verifyActivityByRecaptchaFx } from "@/features/AntiRobot/store/effect";
import { BaseFormStore } from "@/features/BaseForm/types";
import { $uniqueEmails, updateUniqueEmails } from "@/features/UniqueEmails";
import { UniqueEmailsStore } from "@/features/UniqueEmails/types";
import {
  $verifiedPhones,
  updateVerifyPhones,
} from "@/features/VerifyPhoneBySms";
import { verifyPhoneNumberFx } from "@/features/VerifyPhoneBySms/store/effect";
import { VerifiedPhones } from "@/features/VerifyPhoneBySms/types";
import { $sponsors, updateSponsors } from "@/features/VerifySponsor";
import { SponsorMap } from "@/features/VerifySponsor/types";

import { tryChangeStepFx, registrationNewUserFx } from "./effects";
import {
  $isFormLoading,
  $isRegistrationFormValid,
  $registrationStore,
  $stepperControls,
  changeActiveRegistrationFormStep,
  setErrorOnRegistrationFormField,
  changeFormStep,
  setRegistrationFormField,
  submitForm,
  $isFormSubmittedStart,
} from "./store";
import { NextPrevFn } from "../types";

/**
 * Регистрация пользователя
 */
sample({
  clock: submitForm,
  source: $registrationStore,
  filter: and($isRegistrationFormValid),
  fn: (store) => store,
  target: registrationNewUserFx,
});

/**
 * Дергаем событие авторизации после успешной регистрации
 */
sample({
  clock: registrationNewUserFx.doneData,
  target: authorizationByTokens,
});

sample({
  clock: registrationNewUserFx.fail,
  fn: () => false,
  target: $isFormSubmittedStart,
});

/**
 * Переход по степам
 */
sample({
  clock: changeFormStep,
  source: [
    $registrationStore,
    $uniqueEmails,
    $stepperControls,
    $sponsors,
    $verifiedPhones,
  ],
  fn: (
    [form, uniqueEmails, stepperControls, sponsorsMap, verifiedPhonesMap],
    props
  ) => ({
    form: form as BaseFormStore,
    step: props.step,
    next: stepperControls.next as NextPrevFn,
    uniqueEmails: uniqueEmails as UniqueEmailsStore,
    sponsorsMap: sponsorsMap as SponsorMap,
    verifiedPhones: verifiedPhonesMap as VerifiedPhones,
  }),
  target: tryChangeStepFx,
});

// Как только попадаем в попытку сменить степ - включаем лоадер
sample({
  clock: tryChangeStepFx,
  fn: () => true,
  target: $isFormLoading,
});

sample({
  clock: updateUniqueEmails,
  fn: (res) => {
    // сетевая ошибка
    if (!res) {
      return {
        field: "email",
        error:
          "Что-то пошло не так, попробуйте обновить страницу и попробовать еще раз",
        success: false,
      };
    }

    return {
      field: "email",
      error: res.unique
        ? undefined
        : "Ваш адрес уже зарегистрирован в системе, попробуйте новый",
      success: res.unique,
    };
  },
  target: [setErrorOnRegistrationFormField],
});

sample({
  clock: updateSponsors,
  fn: (sponsor) => {
    if (!sponsor) {
      return {
        field: "sponsorId",
        error:
          "Что-то пошло не так, попробуйте обновить страницу и попробовать еще раз",
        success: false,
      };
    }

    return {
      field: "sponsorId",
      error: sponsor.exist ? undefined : "Такого спонсора не существует",
      success: sponsor.exist,
    };
  },
  target: setErrorOnRegistrationFormField,
});

sample({
  clock: verifyPhoneNumberFx.doneData,
  fn: (data) => {
    if ("error" in data) {
      const errorMessage =
        data.error === ARGUMENT_INVALID
          ? "Неверный формат номера телефона"
          : "Что-то пошло не так, попробуйте обновить страницу и попробовать еще раз";
      return {
        field: "phoneNumber",
        error: errorMessage,
        success: false,
      };
    }

    if (data.verify) {
      return {
        field: "phoneNumber",
        error: undefined,
        success: true,
      };
    } else {
      return {
        field: "phoneNumber",
        error: "Такой номер телефона уже зарегистрирован",
        success: false,
      };
    }
  },
  target: setErrorOnRegistrationFormField,
});

sample({
  clock: verifyActivityByRecaptchaFx.doneData,
  fn: (token) => ({
    name: "verifyToken",
    value: token,
  }),
  target: setRegistrationFormField,
});

sample({
  clock: [updateUniqueEmails, updateVerifyPhones],
  source: $stepperControls,
  filter: (_, clockData) => {
    if (!clockData) {
      return false;
    }

    if ("unique" in clockData) {
      return clockData.unique;
    }

    if ("verify" in clockData) {
      return clockData.verify;
    }

    return false;
  },
  fn: (stepperControls) => ({ next: stepperControls.next }),
  target: [tryChangeStepFx],
});

sample({
  clock: [
    changeActiveRegistrationFormStep,
    setErrorOnRegistrationFormField,
    setRegistrationFormField,
  ],
  fn: () => false,
  target: $isFormLoading,
});
