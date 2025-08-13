import {
  ARGUMENT_INVALID,
  ARGUMENT_NOT_PROVIDED,
  INTERNAL_SERVER_ERROR,
  ENTITY_ID_ALREADY_EXIST,
  CANNOT_CREATE_ENTITY,
  CANNOT_UPDATE_ENTITY,
  REPOSITORY_CANNOT_CREATE_DB_RECORD,
  REPOSITORY_CANNOT_UPDATE_DB_RECORD,
} from './exception.codes';
import { ExceptionBase } from './exception.base';

export class ArgumentInvalidException extends ExceptionBase {
  readonly code = ARGUMENT_INVALID;
}
export class ArgumentNotProvidedException extends ExceptionBase {
  readonly code = ARGUMENT_NOT_PROVIDED;
}

export class InternalServerErrorException extends ExceptionBase {
  readonly code = INTERNAL_SERVER_ERROR;
}

export class EntityIdAlreadyCreatedException extends ExceptionBase {
  readonly code = ENTITY_ID_ALREADY_EXIST;
}

export class CannotCreateEntityException extends ExceptionBase {
  readonly code = CANNOT_CREATE_ENTITY;
}
export class CannotUpdateEntityException extends ExceptionBase {
  readonly code = CANNOT_UPDATE_ENTITY;
}

export class CannotCreateDbRecord extends ExceptionBase {
  readonly code = REPOSITORY_CANNOT_CREATE_DB_RECORD;
}
export class CannotUpdateDbRecord extends ExceptionBase {
  readonly code = REPOSITORY_CANNOT_UPDATE_DB_RECORD;
}
