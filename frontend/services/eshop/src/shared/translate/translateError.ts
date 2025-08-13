import { ErrorCode, ErrorMessage, translateErrorCodeIntoRussian, translateErrorMessageIntoRussian } from "./types";
import { config } from '../../entities/config';

export type ErrorArgs = {
  code: ErrorCode;
  message?: ErrorMessage;
};
export class TranslationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TranslationError";
  }
}
export function translateError({ code, message }: ErrorArgs) {
  if (config.region === "ru") {
    if (!message) {
      return translateErrorCodeIntoRussian[code] || "Неизвестная ошибка";
    } else {
      return translateErrorMessageIntoRussian[message] || "Неизвестная ошибка";
    }
  }
  return "Неизвестная ошибка"; // Возвращаем строку, если регион не "ru"
}
export const createTranslationError = (error: ErrorArgs) => {
  const translatedMessage = translateError(error);
  return new TranslationError(translatedMessage);
};
