export type BaseFormStore = {
  [fieldName: string]: {
    value: string;
    error?: string;
    // Если true -> поле было изменено
    touched: boolean;
    // Если true -> поля валидируются
    needValidate: boolean;
  };
};

export type BaseInitialState = {
  [fieldName: string]: {
    defaultValue: string;
    validator?: (value: string) => string | undefined;
    notifyOnError?: boolean;
    touched? : boolean;
    needValidate?: boolean;
  };
};

export type SetFormField = { name: keyof BaseFormStore; value: string };

export type StepperFormInitialState = {
  [stepId: string]: BaseInitialState;
};
