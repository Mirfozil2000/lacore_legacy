import { LINKS } from "@/entities/routing";

type FooterLinks = {
  title: string;
  link: string;
  target?: "_blank";
};

export const forCustomers: FooterLinks[] = [
  { title: "Каталог", link: LINKS.CATALOG },
  { title: "Новинки", link: LINKS.CATALOG },
  { title: "Акции", link: LINKS.CATALOG },
  { title: "Избранное", link: LINKS.CATALOG },
  { title: "Корзина", link: LINKS.CART },
  {
    title: "Личный кабинет",
    // link: LINKS.PERSONAL
    link: "https://lk.lacore.one/login",
  },
];

export const aboutCompany: FooterLinks[] = [
  { title: "О нас", link: LINKS.BECOME_PARTNER + "#about_block" },
  {
    title: "Стань партнером",
    link: LINKS.BECOME_PARTNER + "#become_partner_block",
  },
  { title: "Обучение", link: LINKS.BECOME_PARTNER },
  { title: "Новости", link: LINKS.BECOME_PARTNER },
  { title: "Контакты", link: LINKS.BECOME_PARTNER + "#contacts_block" },
];

export const support: FooterLinks[] = [
  { title: "Вопрос-ответ", link: LINKS.BECOME_PARTNER + "#contacts_block" },
  { title: "Контакты", link: LINKS.BECOME_PARTNER + "#contacts_block" },
  { title: "Доставка", link: "/" },
  { title: "Реквизиты компании", link: "/info/company-info", target: "_blank" },
  { title: "Оплата", link: "/info/payment", target: "_blank" },
  { title: "Претензии и возвраты", link: "/info/return", target: "_blank" },
  { title: "Публичная оферта", link: "/info/oferta", target: "_blank" },
];
