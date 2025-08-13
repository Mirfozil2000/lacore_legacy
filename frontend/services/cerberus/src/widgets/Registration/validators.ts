import { z } from "zod";

export const validateName = z
  .string()
  .trim()
  .min(1, "Имя не может быть пустым")
  .max(50, "Слишком длинное имя")
  .regex(
    /[a-zA-Z]|[а-яА-ЯёЁ]|[ ]|-/gm,
    "В имени могут использоваться только литинница, кириллица, дефисы и пробелы"
  );

export const surnameValidator = z
  .string()
  .trim()
  .min(1, "Фамилия не может быть пустой")
  .max(50, "Слишком длинная фамилия")
  .regex(
    /[a-zA-Z]|[а-яА-ЯёЁ]|[ ]|-/gm,
    "В фамилии могут использоваться только латиница, кириллица, дефисы и пробелы"
  );

export const validateDay = z
  .string()
  .trim()
  .min(1, "Введите ваш день день рождения")
  .max(2, "Неправильно введена дата")
  .regex(/(0[1-9]|[12]\d|3[01])/, "Дата должна быть в формате дд");

export const validateMonth = z
  .string()
  .trim()
  .min(1, "Укажите месяц вашего рождения");
export const validateGender = z.string().trim().min(1, "Укажите ваш пол");

export const validateYear = z
  .string()
  .trim()
  .min(4, "Введите ваш год рождения")
  .max(4, "Введите ваш год рождения")
  .refine(
    (value) =>
      parseInt(value) > 1950 && parseInt(value) < new Date().getFullYear() - 17,
    { message: "Неправильный год рождения" }
  );

export const validateEmail = z
  .string()
  .max(35, "Ваш email слишком длинный")
  .email("Некорретный email");

export const validatePassword = z
  .string()
  .trim()
  .min(1, "Пароль не может быть пустым")
  .min(6, "Cлишком короткий пароль")
  .max(20, "Пароль слишком длинный, у нас лимит на 20 символов")
  .regex(
    /[a-zA-Z]|-|!|@|#|$|/gm,
    "Пароль должен содержать латинские строчные, заглавные буквы и/или символы -!@#$"
  );

export const validateVerifyCode = z.string().trim().min(1, "Введите код");

export const validatePhone = (phone: string): string | undefined => {
  if (phone.includes("_")) {
    return "Введте телефон полностью";
  }

  return undefined;
};
