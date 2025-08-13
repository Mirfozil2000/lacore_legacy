export enum RegistrationStepper {
  NAME_STEP = "NAME_STEP",
  AGE_STEP = "AGE_STEP",
  EMAIL_STEP = "EMAIL_STEP",
  PASSWORD_STEP = "PASSWORD_STEP",
  PHONE_STEP = "PHONE_STEP",
  VERIFY_PHONE_STEP = "VERIFY_PHONE_STEP",
  SPONSOR_STEP = "SPONSOR_STEP",
  ANTI_ROBOT_STEP = "ANTI_ROBOT_STEP",
}

export const ORDER = [
  RegistrationStepper.NAME_STEP,
  RegistrationStepper.AGE_STEP,
  RegistrationStepper.EMAIL_STEP,
  RegistrationStepper.PASSWORD_STEP,
  RegistrationStepper.PHONE_STEP,
  RegistrationStepper.SPONSOR_STEP,
  RegistrationStepper.ANTI_ROBOT_STEP
  // RegistrationStepper.VERIFY_PHONE_STEP,
];
