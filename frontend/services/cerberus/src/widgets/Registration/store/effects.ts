import { isModelResolved } from "@lacore/transport";
import { createEffect } from "effector";

import { BaseFormStore } from "@/features/BaseForm/types";
import { createNotification } from "@/features/Notification/stores/NotificationStore";
import { loadIsEmailUnique } from "@/features/UniqueEmails";
import { verifyPhone } from "@/features/VerifyPhoneBySms";
import { loadSponsorByUid } from "@/features/VerifySponsor/store";

import {
  changeActiveRegistrationFormStep,
  setErrorOnRegistrationFormField,
  validateRegistrationForm,
} from "./store";
import { RegisterNewUserModelParams, registrationApi } from "../api/transport";
import { RegistrationStepper } from "../const";
import { ChangeFormStepFxProps } from "../types";
import { phoneStringToNumber } from "../utils";

export const registrationNewUserFx = createEffect(
  async (fields: BaseFormStore) => {
    const user: RegisterNewUserModelParams = {
      email: fields.email.value,
      password: fields.password.value,
      sponsorUid: fields.sponsorId.value,
      phoneNumber: `7${phoneStringToNumber(fields.phoneNumber.value)}`,
      name: fields.name.value,
      surname: fields.surname.value,
      confirmPassword: fields.confirmPassword.value,
      genderSlug: fields.gender.value,
      birthday: `${fields.year.value}.${fields.month.value}.${fields.day.value}`,
      verifyToken: `${fields.verifyToken.value}`,
    };

    const [response] = await registrationApi.registrationNewUser({
      ...user,
    });

    if (isModelResolved(response)) {
      const { accessToken, refreshToken } = response.data as { accessToken: string; refreshToken: string };

      return {
        accessToken,
        refreshToken,
      };
    }

    createNotification({
      message: 'Что-то пошло не так, пожалуйста, перезагрузите страницу и попробуйте еще раз',
      type: 'error'
    });

    throw new Error('response is not resolved');
  }
);

export const tryChangeStepFx = createEffect(
  async (props: ChangeFormStepFxProps) => {
    if (props.step === RegistrationStepper.EMAIL_STEP && props.form) {
      const email = props.form.email.value;

      if (props.form.email.error) {
        return validateRegistrationForm();
      }

      if (!props.uniqueEmails || !props.uniqueEmails[email]) {
        return loadIsEmailUnique(email);
      }
    }

    if (props.step === RegistrationStepper.PASSWORD_STEP && props.form) {
      const password = props.form.password.value;
      const confirmPassword = props.form.confirmPassword.value;

      if (password !== confirmPassword) {
        return setErrorOnRegistrationFormField({
          field: "confirmPassword",
          error: "Пароли не совпадают",
        });
      }
    }

    if (props.step === RegistrationStepper.SPONSOR_STEP && props.form) {
      const sponsorId = props.form.sponsorId.value;

      // разрешается пропустить этот шаг
      if (sponsorId && props.sponsorsMap && !props.sponsorsMap[sponsorId]) {
        return props.form.sponsorId.error
          ? validateRegistrationForm()
          : loadSponsorByUid(sponsorId);
      }
    }

    if (props.step === RegistrationStepper.PHONE_STEP && props.form) {
      const phoneNumber = props.form.phoneNumber.value;

      if (props.form.phoneNumber.error) {
        return validateRegistrationForm();
      }

      if (props.verifiedPhones && !props.verifiedPhones[phoneNumber]) {
        return verifyPhone(phoneNumber);
      }
    }

    if (props.next) {
      return changeActiveRegistrationFormStep(props.next());
    }
  }
);
