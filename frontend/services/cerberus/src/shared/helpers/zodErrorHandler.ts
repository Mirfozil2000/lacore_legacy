import { ZodError, z } from "zod";

export const zodErrorHandler =
  (
    zodScheme:
      | z.ZodString
      | z.ZodNumber
      | z.ZodEffects<z.ZodString, string, string>
  ) =>
  (value: string | number): string | undefined => {
    try {
      zodScheme.parse(value);
    } catch (error) {
      if (error instanceof ZodError) return error.issues[0].message;

      return "Что-то пошло не так";
    }

    return undefined;
  };
