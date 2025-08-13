import { createEffect, createEvent, createStore, sample } from "effector";

import { createNotification } from "@/features/Notification/stores/NotificationStore";

import {
  BaseFormStore,
  BaseInitialState,
  SetFormField,
  StepperFormInitialState,
} from "../types";

export const createForm = (initialState: BaseInitialState) => {
  const form = Object.keys(initialState).reduce((acc, fieldName) => {
    acc[fieldName] = {
      value: initialState[fieldName].defaultValue || "",
      touched: false,
      needValidate:
        typeof initialState[fieldName].needValidate === "undefined"
          ? true
          : Boolean(initialState[fieldName].needValidate),
    };
    return acc;
  }, {} as BaseFormStore);

  // Наша форма будет храниться в сторе $baseFormOnStore
  const $baseFormOnStore = createStore<BaseFormStore>(form);
  // Валидна ли форма
  const $isFormValid = createStore<boolean>(false);
  // Трогали ли поля формы
  const $isFormWasTouched = createStore<boolean>(false);

  // Для изменения формы мы будем использовать событие setFormField
  const setFormField = createEvent<SetFormField>();

  // Отправляем нотификашку, если есть ошибка, что мы отправили нотификашу
  const sendNotificationFx = createEffect((store: BaseFormStore) => {
    const fieldWithError = Object.keys(store).find(
      (fieldName) => store[fieldName].error
    );
    const error = store[fieldWithError ?? ""]?.error;

    if (
      error &&
      initialState[fieldWithError ?? ""]?.notifyOnError &&
      store[fieldWithError ?? ""].needValidate
    ) {
      createNotification({
        message: error,
        type: "error",
        skipIfExist: true,
      });
    }
  });

  // Меняет ошибку на определенном поле формы
  const setErrorOnFormField = createEvent<{
    field: string;
    error: string | undefined;
  }>();

  $baseFormOnStore.on(setErrorOnFormField, (store, props) => ({
    ...store,
    [props.field]: {
      ...store[props.field],
      error: props.error,
    },
  }));

  // Делает форму не валидной (форсированно меняем $isFormValid)
  const invalidateForm = createEvent();

  $baseFormOnStore.on(setFormField, (store, { name, value }) => ({
    ...store,
    [name]: {
      ...store[name],
      value: value || "",
      error: undefined,
      touched: true,
    },
  }));

  const validateFields = createEvent();

  // Даем снаружи возможность тригернуть валидатор формы
  $baseFormOnStore.on(validateFields, (store) => {
    const newStore = { ...store };

    Object.keys(initialState).forEach((fieldName) => {
      const validator = initialState[fieldName].validator;
      const validatorResult = validator && validator(store[fieldName].value);

      if (store[fieldName].needValidate && validatorResult) {
        newStore[fieldName].error = validatorResult;
      }
    });

    return newStore;
  });

  // Трогаем форму
  $isFormWasTouched.on(setFormField, (_) => true);

  // Подвязываем валидацию формы к отправке нотификашки
  sample({
    clock: validateFields,
    source: $baseFormOnStore,
    target: sendNotificationFx,
  });

  // Принудительно инвалидируем форму
  $isFormValid.on(invalidateForm, (_) => false);

  // Проверяем, валидна ли форма
  $isFormValid.on([setFormField, validateFields], (_) => {
    const fields = $baseFormOnStore.getState();

    for (const fieldName of Object.keys(fields)) {
      const validator = initialState[fieldName].validator;
      const validatorResult = validator && validator(fields[fieldName].value);

      if (validatorResult && fields[fieldName].needValidate) {
        return false;
      }
    }

    return true;
  });

  return {
    $store: $baseFormOnStore,
    $isFormValid,
    $isFormWasTouched,
    setFormField,
    validateFields,
    invalidateForm,
    setErrorOnFormField,
  };
};

export const createStepperForm = (
  initialState: StepperFormInitialState,
  activeStep?: string
) => {
  // Тут просто делаем плоскую структуру полей, и каждое поле помечаем, что не нужно его валидировать
  // ибо в форме-степпере - валидируем только активный степ и решается это снаружи/параметром activeStep
  const baseInitialState = Object.keys(initialState).reduce(
    (acc, key) => ({
      ...acc,
      ...Object.keys(initialState[key]).reduce(
        (_acc, fieldName) => ({
          ..._acc,
          [fieldName]: {
            ...initialState[key][fieldName],
            needValidate: false,
          },
        }),
        {}
      ),
    }),
    {} as BaseInitialState
  );

  if (activeStep) {
    Object.keys(initialState[activeStep]).forEach((key) => {
      baseInitialState[key].needValidate = true;
    });
  }

  const changeActiveStep = createEvent<string | undefined | null>();

  // Тут создаем просто обычную форму
  const {
    $store,
    $isFormValid,
    setFormField,
    validateFields,
    invalidateForm,
    $isFormWasTouched,
    setErrorOnFormField,
  } = createForm(baseInitialState);

  // Включаем валидацию полей активной части формы (степа/окна)
  $store.on(changeActiveStep, (form, stepId) => {
    if (!stepId && typeof stepId !== "number") {
      return {
        ...form,
      };
    }

    const fieldsByStep = Object.keys(initialState[stepId]);

    Object.keys(form).forEach((field) => {
      form[field] = {
        ...form[field],
        needValidate: false,
      };
    });

    fieldsByStep.forEach((fieldName) => {
      form[fieldName] = {
        ...form[fieldName],
        needValidate: true,
      };
    });

    return {
      ...form,
    };
  });

  $isFormValid.on(changeActiveStep, (state, stepId) => {
    if (!stepId && typeof stepId !== "number") {
      return state;
    }

    const fieldsByStep = Object.keys(initialState[stepId]);
    const fields = $store.getState();

    for (const fieldName of fieldsByStep) {
      const validator = initialState[stepId][fieldName].validator;
      const validatorResult = validator && validator(fields[fieldName].value);

      if (validatorResult) {
        return false;
      }
    }

    return true;
  });

  return {
    $store,
    $isFormValid,
    $isFormWasTouched,
    setFormField,
    validateFields,
    changeActiveStep,
    invalidateForm,
    setErrorOnFormField,
  };
};
