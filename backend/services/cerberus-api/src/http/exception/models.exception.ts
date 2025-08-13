import {
  ExceptionBase,
  UNKNWON_MODEL_EXCEPTION,
  PHONE_TOKEN_DOES_NOT_VALID,
  AUTHORIZATION_EXCEPTION,
  SESSION_NOT_PROVIDED,
} from '@lib/exception';

export class UnknownModelException extends ExceptionBase {
  readonly code = UNKNWON_MODEL_EXCEPTION;
}

export class PhoneTokenDoesNotValidException extends ExceptionBase {
  readonly code = PHONE_TOKEN_DOES_NOT_VALID;
}

export class SessionNotProvidedException extends ExceptionBase {
  readonly code = SESSION_NOT_PROVIDED;
}

export class AuthorizationException extends ExceptionBase {
  readonly code = AUTHORIZATION_EXCEPTION;
}
