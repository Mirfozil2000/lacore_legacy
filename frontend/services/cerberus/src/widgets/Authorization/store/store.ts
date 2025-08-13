import { createEvent } from "effector";

import { createForm } from "@/features/BaseForm";
import { zodErrorHandler } from "@/shared/helpers/zodErrorHandler";

import { validateLogin, validatePassword } from "../validators";

const { $store, setFormField, $isFormValid, validateFields, invalidateForm, $isFormWasTouched } = createForm({
  login: {
    defaultValue: "",
    validator: zodErrorHandler(validateLogin),
    notifyOnError: true,
  },
  password: {
    defaultValue: "",
    validator: zodErrorHandler(validatePassword),
    notifyOnError: true,
  },
});

export const $authorizationStore = $store;
export const setAuthFormField = setFormField;

export const $isAuthFormWasTouched = $isFormWasTouched;
export const $isAuthFormValid = $isFormValid;
export const validateAuthFields = validateFields;
export const invalidateAuthForm = invalidateForm;

export const submitForm = createEvent();
