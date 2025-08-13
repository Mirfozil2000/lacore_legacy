import { z } from "zod";

export const validateLogin = z.string().min(1, "Логин не может быть пустым");

export const validatePassword = z
    .string()
    .trim()
    .min(1, "Пароль не может быть пустым")
    .max(20, "Слишком длинный пароль")
    .regex(
        /[a-zA-Z]|-|!|@|#|$|/gm,
        "Пароль должен содержать латинские строчные, заглавные буквы или символы -!@#$"
    );

