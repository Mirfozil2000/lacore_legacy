export type VerifiedPhones = {
  [key: string]: boolean;
}

export type UpdateVerifiedPhones = {
  phone: string;
  verify: boolean;
}

export type VerfiyPhoneError = {
  phone: string;
  error: string;
};
