export enum ErrorCode {
  CART_DOESNT_EXIST = "CART_DOESNT_EXIST",
  EMPTY_CART = "EMPTY_CART",
  CANNOT_ADD_ITEM_TO_CART = "CANNOT_ADD_ITEM_TO_CART",
  WAREHOUSE_ITEM_NOT_AVAILABLE = "WAREHOUSE_ITEM_NOT_AVAILABLE",
  INTERNAL_SERVER_ERROR = "GENERIC.INTERNAL_SERVER_ERROR",
  STATUS_CHANGE_NOT_AVAILABLE_FOR_THIS_ORDER = "STATUS_CHANGE_NOT_AVAILABLE_FOR_THIS_ORDER",
  STEP_ALREADY_IN_CART = "STEP_ALREADY_IN_CART",
  CANT_ADD_STEP_OUT_OF_PROGRAM = "CANT_ADD_STEP_OUT_OF_PROGRAM",
  NOT_ENOUGH_AVAILABLE_WAREHOUSE_ITEMS = "NOT_ENOUGH_AVAILABLE_WAREHOUSE_ITEMS",
  NOT_ENOUGH_AMOUNT_IN_WALLET = "NOT_ENOUGH_AMOUNT_IN_WALLET",
  NUMBER_IS_NOT_CORRECT = "NUMBER_IS_NOT_CORRECT",
  CANNOT_CANCEL_UNPAID_ORDER = "CANNOT_CANCEL_UNPAID_ORDER",
  APPROVAL_CODE_WAS_ALREADY_USED = "APPROVAL_CODE_WAS_ALREADY_USED",
  INCORRECT_APPROVAL_CODE = "INCORRECT_APPROVAL_CODE",
  CANNOT_CANCEL_ORDER_FROM_ANOTHER_MONTH = "CANNOT_CANCEL_ORDER_FROM_ANOTHER_MONTH",
  ORDER_ID_DOESNT_EXIST = "ORDER_ID_DOESNT_EXIST",
  ARGUMENT_INVALID = 'ARGUMENT_INVALID'
}
export enum ErrorMessage {
  not_enough_warehouse_items = "not_enough_warehouse_items",
  internal_server_error = "internal_server_error",
  transaction_not_valid_contact_us = "transaction_not_valid_contact_us",
  cannot_cancel_order_will_affect_bought_step = 'cannot_cancel_order_will_affect_bought_step',
  order_doesnt_exist = "order_doesnt_exist",
  entity_personalPoints_not_valid = 'entity_personalPoints_not_valid',
  status_not_available_for_this_order = 'status_not_available_for_this_order'
}
export const translateErrorCodeIntoRussian = {
  [ErrorCode.CART_DOESNT_EXIST]: "Корзина не существует",
  [ErrorCode.EMPTY_CART]: "Корзина пустая",
  [ErrorCode.CANNOT_ADD_ITEM_TO_CART]: "Невозможно добавить товар в корзину",
  [ErrorCode.WAREHOUSE_ITEM_NOT_AVAILABLE]: "Недостаточно позиции",
  [ErrorCode.INTERNAL_SERVER_ERROR]: "Ошибка с сервером",
  [ErrorCode.STATUS_CHANGE_NOT_AVAILABLE_FOR_THIS_ORDER]:
    "ИЗМЕНЕНИЕ СТАТУСА НЕДОСТУПНО ДЛЯ ЭТОГО ЗАКАЗА",
  [ErrorCode.STEP_ALREADY_IN_CART]: 'Шаг уже добавлен в карту',
  [ErrorCode.CANT_ADD_STEP_OUT_OF_PROGRAM]: "Невозможно добавить шаг вне программы",
  [ErrorCode.NOT_ENOUGH_AVAILABLE_WAREHOUSE_ITEMS]: "Недостаточно доступных складских позиции",
  [ErrorCode.NOT_ENOUGH_AMOUNT_IN_WALLET]: "Недостаточно средств в кошельке",
  [ErrorCode.NUMBER_IS_NOT_CORRECT]: "Некорректный номер",
  [ErrorCode.CANNOT_CANCEL_UNPAID_ORDER]: "Нельзя отменить неоплаченный заказ",
  [ErrorCode.APPROVAL_CODE_WAS_ALREADY_USED]: "Код утверждение уже использован",
  [ErrorCode.INCORRECT_APPROVAL_CODE]: "Неправильный код утвепждение",
  [ErrorCode.CANNOT_CANCEL_ORDER_FROM_ANOTHER_MONTH]: "Нельзя отменить заказ с другого месяца",
  [ErrorCode.ORDER_ID_DOESNT_EXIST]: "ID заказа не найден",
  [ErrorCode.ARGUMENT_INVALID]: "Недействительный аргумент"
};
export const translateErrorMessageIntoRussian = {
  [ErrorMessage.not_enough_warehouse_items]:
    "Недостаточно позиции чтобы добавить",
  [ErrorMessage.internal_server_error]: "Неизвестная ошибка с сервером",
  [ErrorMessage.transaction_not_valid_contact_us]:"Оплата не действительна, свяжитесь с нами",
  [ErrorMessage.cannot_cancel_order_will_affect_bought_step]: "Невозможно отменить заказ после покупки шага",
  [ErrorMessage.order_doesnt_exist]: "Заказ не найден",
  [ErrorMessage.entity_personalPoints_not_valid]: 'Шаги недействительны',
  [ErrorMessage.status_not_available_for_this_order]: 'ИЗМЕНЕНИЕ СТАТУСА НЕДОСТУПНО ДЛЯ ЭТОГО ЗАКАЗА'
};

