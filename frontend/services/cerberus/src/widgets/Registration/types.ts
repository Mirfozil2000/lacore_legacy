import { BaseFormStore } from "@/features/BaseForm/types";
import { UniqueEmailsStore } from "@/features/UniqueEmails/types";
import { VerifiedPhones } from "@/features/VerifyPhoneBySms/types";
import { SponsorMap } from "@/features/VerifySponsor/types";

import { RegistrationStepper } from "./const";

export type ChangeFormStepProps = {
  step: RegistrationStepper;
};

export type ChangeFormStepFxProps = {
  step?: RegistrationStepper;
  form?: BaseFormStore;
  next?: NextPrevFn;

  uniqueEmails?: UniqueEmailsStore;
  sponsorsMap?: SponsorMap;
  verifiedPhones?: VerifiedPhones
};

export type NextPrevFn = () => RegistrationStepper | null;
