import { ArgumentInvalidException } from '@lib/exception';
import { ValidationError } from 'class-validator';

//classValidatorErrorParser

export function classValidatorErrorParser(
  validationErrors: unknown | Error | ValidationError,
  method: string,
) {
  if (
    Array.isArray(validationErrors) &&
    validationErrors[0] instanceof ValidationError
  ) {
    throw new ArgumentInvalidException({
      message: `${method}_${validationErrors[0].property}`,
    });
  }

  throw validationErrors;
}
