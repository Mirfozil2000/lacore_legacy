import { ExceptionBase } from "@lib/exception";
import {
  SPONSOR_DOES_NOT_EXIST,
  USER_ALREADY_EXIST,
  USER_DOES_NOT_EXIST,
  VALUES_OBJECT_DOES_NOT_EXIST,
  VALUES_OBJECT_NOT_FOUND_IN_DATABASE,
} from "./codes";

export class ValuesObjectDoesNotExist extends ExceptionBase {
  readonly code = VALUES_OBJECT_DOES_NOT_EXIST;
}

export class ValuesObjectNotFoundInDatabase extends ExceptionBase {
  readonly code = VALUES_OBJECT_NOT_FOUND_IN_DATABASE;
}

export class UserAlreadyExistException extends ExceptionBase {
  readonly code = USER_ALREADY_EXIST;
}

export class SponsorDoesNotExistException extends ExceptionBase {
  readonly code = SPONSOR_DOES_NOT_EXIST;
}

export class UserDoesNotExistException extends ExceptionBase {
  readonly code = USER_DOES_NOT_EXIST;
}
