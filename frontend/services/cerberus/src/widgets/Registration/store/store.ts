import { createEvent, createStore } from "effector";

import { createStepperForm } from "@/features/BaseForm";
import { zodErrorHandler } from "@/shared/helpers/zodErrorHandler";

import { getStepperControls } from "./stepper";
import { ORDER, RegistrationStepper } from "../const";
import { ChangeFormStepProps } from "../types";
import {
  surnameValidator,
  validateDay,
  validateGender,
  validateMonth,
  validateName,
  validateYear,
  validateEmail,
  validatePassword,
  validatePhone,
} from "../validators";

/**
 * Инициализация стора формы
 * тут мы указываем валидаторы и куски формы по степпам
 */
const {
  $store,
  setFormField,
  $isFormValid,
  validateFields,
  changeActiveStep,
  setErrorOnFormField,
} = createStepperForm(
  {
    [RegistrationStepper.NAME_STEP]: {
      name: {
        defaultValue: "",
        validator: zodErrorHandler(validateName),
        notifyOnError: true,
      },
      surname: {
        defaultValue: "",
        validator: zodErrorHandler(surnameValidator),
        notifyOnError: true,
      },
    },
    [RegistrationStepper.AGE_STEP]: {
      gender: {
        defaultValue: "",
        validator: zodErrorHandler(validateGender),
        notifyOnError: true,
      },
      day: {
        defaultValue: "",
        validator: zodErrorHandler(validateDay),
        notifyOnError: true,
      },
      month: {
        defaultValue: "",
        validator: zodErrorHandler(validateMonth),
        notifyOnError: true,
      },
      year: {
        defaultValue: "",
        validator: zodErrorHandler(validateYear),
        notifyOnError: true,
      },
    },
    [RegistrationStepper.EMAIL_STEP]: {
      email: {
        defaultValue: "",
        validator: zodErrorHandler(validateEmail),
        notifyOnError: true,
      },
    },
    [RegistrationStepper.PASSWORD_STEP]: {
      password: {
        defaultValue: "",
        validator: zodErrorHandler(validatePassword),
        notifyOnError: true,
      },
      confirmPassword: {
        defaultValue: "",
        validator: zodErrorHandler(validatePassword),
        notifyOnError: true,
      },
    },
    [RegistrationStepper.SPONSOR_STEP]: {
      sponsorId: {
        defaultValue: "",
        notifyOnError: true,
      },
    },
    [RegistrationStepper.PHONE_STEP]: {
      phoneNumber: {
        defaultValue: "",
        notifyOnError: true,
        validator: validatePhone,
      },
    },
    [RegistrationStepper.ANTI_ROBOT_STEP]: {
      verifyToken: {
        defaultValue: '',
        notifyOnError: false,
      }
    }
  },
  ORDER[0]
);

// Переназываем переменые для удобства
export const $registrationStore = $store;
export const setRegistrationFormField = setFormField;
export const setErrorOnRegistrationFormField = setErrorOnFormField;

export const $isRegistrationFormValid = $isFormValid;
export const validateRegistrationForm = validateFields;

export const changeActiveRegistrationFormStep = changeActiveStep;

/**
 * Зона докручивания логики для работы с асинхронными степами
 */
// Показывает, грузится ли форма
export const $isFormLoading = createStore(false);

// Получаем контроль для степпера
export const { $stepperControls, setStepperControls } = getStepperControls();

// Тригеррим на каждое изменение степа
// Кнопка "Далее" в форме
export const changeFormStep = createEvent<ChangeFormStepProps>();

// Финальный сабмит формы на регистрацию пользователя
export const submitForm = createEvent();

export const $isFormSubmittedStart = createStore(false);
$isFormSubmittedStart.on(submitForm, () => true);
