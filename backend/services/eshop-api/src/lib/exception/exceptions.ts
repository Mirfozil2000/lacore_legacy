import {
  ARGUMENT_INVALID,
  ARGUMENT_NOT_PROVIDED,
  INTERNAL_SERVER_ERROR,
  ENTITY_ID_ALREADY_EXIST,
  CANNOT_CREATE_ENTITY,
  CANNOT_UPDATE_ENTITY,
  REPOSITORY_CANNOT_CREATE_DB_RECORD,
  REPOSITORY_CANNOT_UPDATE_DB_RECORD,
  YOUR_CART_IS_FROZEN,
  STEP_ALREADY_IN_CART,
  WAREHOUSE_ITEM_NOT_AVAILABLE,
  NOT_ENOUGH_AVAILABLE_WAREHOUSE_ITEMS,
  NOT_ENOUGH_AMOUNT_IN_WALLET,
  CART_DOESNT_EXIST,
  EMPTY_CART,
  STATUS_CHANGE_NOT_AVAILABLE_FOR_THIS_ORDER,
  CANNOT_CANCEL_UNPAID_ORDER,
  NUMBER_IS_NOT_CORRECT,
  ORDER_ID_DOESNT_EXIST,
  CANT_ADD_STEP_OUT_OF_PROGRAM,
  CANNOT_CANCEL_ORDER_FROM_ANOTHER_MONTH,
  APPROVAL_CODE_WAS_ALREADY_USED,
  INCORRECT_APPROVAL_CODE,
  CANNOT_ADD_ITEM_TO_CART,
} from "./exception.codes";
import { ExceptionBase } from "./exception.base";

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

export class CannotUpdateNotExistingCart extends ExceptionBase {
  readonly code = CART_DOESNT_EXIST;
}

export class CannotUseEmptyCart extends ExceptionBase {
  readonly code = EMPTY_CART;
}

export class CannotUpdateFrozenCart extends ExceptionBase {
  readonly code = YOUR_CART_IS_FROZEN;
}

export class CannotAddItemToCart extends ExceptionBase {
  readonly code = CANNOT_ADD_ITEM_TO_CART;
}

export class CannotAddStepToCart extends ExceptionBase {
  readonly code = STEP_ALREADY_IN_CART;
}

export class CannotAddStepToCartBecauseOfProgram extends ExceptionBase {
  readonly code = CANT_ADD_STEP_OUT_OF_PROGRAM;
}

export class WarehouseItemNotAvailable extends ExceptionBase {
  readonly code = WAREHOUSE_ITEM_NOT_AVAILABLE;
}

export class CannotDeleteEnoughWarehouseItems extends ExceptionBase {
  readonly code = NOT_ENOUGH_AVAILABLE_WAREHOUSE_ITEMS;
}

export class CannotCreditTheAmountInWallet extends ExceptionBase {
  readonly code = NOT_ENOUGH_AMOUNT_IN_WALLET;
}

export class CannotChangeWalletNumber extends ExceptionBase {
  readonly code = NUMBER_IS_NOT_CORRECT;
}

export class CannotChangeOrderStatus extends ExceptionBase {
  readonly code = STATUS_CHANGE_NOT_AVAILABLE_FOR_THIS_ORDER;
}

export class CannotCancelOrder extends ExceptionBase {
  readonly code = CANNOT_CANCEL_UNPAID_ORDER;
}

export class ApprovalCodeAlreadyUsed extends ExceptionBase {
  readonly code = APPROVAL_CODE_WAS_ALREADY_USED;
}

export class IncorrectApprovalCode extends ExceptionBase {
  readonly code = INCORRECT_APPROVAL_CODE;
}

export class CannotCancelOrderFromPrevMonth extends ExceptionBase {
  readonly code = CANNOT_CANCEL_ORDER_FROM_ANOTHER_MONTH;
}

export class CannotOperateWithOrder extends ExceptionBase {
  readonly code = ORDER_ID_DOESNT_EXIST;
}
