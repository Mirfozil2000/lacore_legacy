import { config } from "@/entities/config";

export const defaultLocation = "Москва";
export const yandexMapApiKey = "dd50e5b3-7f93-4916-9f9e-27ce1f0582a1";
export const servicePath = config.urls.eshop.front + "/api/sdek";

export const fromLocation = {
  country_code: "RU",
  city: "Москва",
  postal_code: 111524,
  code: 1097,
  address: "Россия, Москва, ул. Электродная, 9",
};
export const goods = [
  {
    width: 26,
    height: 24,
    length: 45,
    weight: 5000,
  },
];

export const tariffs = {
  office: [136, 234, 368, 378],
  // office: [779, 483, 486], // экспрессы // TODO: доделать функционал выбора экспресс доставки
};
