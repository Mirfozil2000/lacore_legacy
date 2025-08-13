export enum PersonalSlug {
  PROFILE = "profile",
  ORDERS = "orders",
  WALLET = "wallet",
}

export const PersonalTranslation = {
  [PersonalSlug.PROFILE]: "Персональная информация",
  [PersonalSlug.ORDERS]: "Заказы",
  [PersonalSlug.WALLET]: "Кошелек",
};

export const personalList: PersonalSlug[] = [
  PersonalSlug.PROFILE,
  PersonalSlug.ORDERS,
  PersonalSlug.WALLET,
];
