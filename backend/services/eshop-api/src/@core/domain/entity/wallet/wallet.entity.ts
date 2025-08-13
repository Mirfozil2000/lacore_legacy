import { Entity } from "@lib/domain/entity.base";
import type { WalletEntityProps } from "./wallet.types";
import { ArgumentInvalidException } from "@lib/exception";
import { isBoolean, isNumber } from "class-validator";
/* Домен сущности Кошелька */
export class WalletEntity extends Entity<WalletEntityProps> {
  static create(props: WalletEntityProps) {
    return new WalletEntity({
      id: undefined, // базковый id, пока его не знаем
      props: {
        userId: props.userId,
        region: props.region,
        isFrozen: props.isFrozen,
        amount: props.amount,
        walletHistory: props.walletHistory,
      },
    });
  }
  /**
   * Валидация Кошелька
   * только синхронные проверки
   * хотим, чтоб кривой кошелек не смог создаться
   * и попасть в базку
   */
  protected validate(): void {
    // хелпер для проверки свойств сущности

    const checkProp = (
      prop: any,
      name: string,
      validator: (value: any) => boolean
    ) => {
      if (!validator(prop)) {
        throw new ArgumentInvalidException({
          message: `entity_${name}_not_valid`,
        });
      }
    };
    checkProp(this.props.userId, "userId", (value) => isNumber(value));
    checkProp(this.props.isFrozen, "isFrozen", (value) => isBoolean(value));
    checkProp(
      this.props.amount,
      "amount",
      (value) => isNumber(value) && value >= 0
    );
  }
}
