export type UserEntity = {
  id: number;
  uid: string;
  name: string;
  surname: string;
  phoneNumber: string;
  email: string;
  sponsorUid: string;
  gender: Gender;
  birthday: Date;
};

export type UserStatusAndPoints = {
  personalPoints: number;
  grade: RankSlug;
};

export const enum Gender {
  MALE = "male",
  FEMALE = "female",
}

export const enum RankSlug {
  CONSULTANT1 = "consultant1",
  CONSULTANT2 = "consultant2",
  CONSULTANT3 = "consultant3",
  CONSULTANT4 = "consultant4",
  CONSULTANT5 = "consultant5",
  ORDINARY_MANAGER = "ordinary_manager",
  SENIOR_MANAGER = "senior_manager",
  TOP_MANAGER = "top_manager",
  DIRECTOR1 = "director1",
  DIRECTOR2 = "director2",
  DIRECTOR3 = "director3",
  DIRECTOR4 = "director4",
  REGIONAL_DIRECTOR = "regional_director",
  SILVER = "silver_director",
  GOLD_DIRECTOR = "gold_director",
  PLATINUM_DIRECTOR = "platinum_director",
  PEARL_VIP = "pearl_vip",
  EMERALD_VIP = "emerald_vip",
  SAPPHIRE_VIP = "saphire_vip",
  RUBY_VIP = "ruby_vip",
  DIAMOND_VIP = "diamond_vip",
  CROWNED_VIP = "crowned_vip",
  STAR_VIP = "star_vip",
}

export const rankSlugTranslate = {
  [RankSlug.CONSULTANT1]: "Консультант 1",
  [RankSlug.CONSULTANT2]: "Консультант 2",
  [RankSlug.CONSULTANT3]: "Консультант 3",
  [RankSlug.CONSULTANT4]: "Консультант 4",
  [RankSlug.CONSULTANT5]: "Консультант 5",
  [RankSlug.ORDINARY_MANAGER]: "Ординарный менеджер",
  [RankSlug.SENIOR_MANAGER]: "Старший менеджер",
  [RankSlug.TOP_MANAGER]: "Топ-менеджер",
  [RankSlug.DIRECTOR1]: "Директор 1",
  [RankSlug.DIRECTOR2]: "Директор 2",
  [RankSlug.DIRECTOR3]: "Директор 3",
  [RankSlug.DIRECTOR4]: "Директор 4",
  [RankSlug.REGIONAL_DIRECTOR]: "Региональный директор",
  [RankSlug.SILVER]: "Серебряный директор",
  [RankSlug.GOLD_DIRECTOR]: "Золотой директор",
  [RankSlug.PLATINUM_DIRECTOR]: "Платиновый директор",
  [RankSlug.PEARL_VIP]: "Жемчужный VIP",
  [RankSlug.EMERALD_VIP]: "Изумрудный VIP",
  [RankSlug.SAPPHIRE_VIP]: "Сапфировый VIP",
  [RankSlug.RUBY_VIP]: "Рубиновый VIP",
  [RankSlug.DIAMOND_VIP]: "Алмазный VIP",
  [RankSlug.CROWNED_VIP]: "Коронованный VIP",
  [RankSlug.STAR_VIP]: "Звездный VIP",
};
