import { Entity } from "@lib/domain/entity.base";
import type { CartEntityProps } from "./cart.types";
import { ArgumentInvalidException } from "@lib/exception";

/* Домен сущности Корзины */
export class CartEntity extends Entity<CartEntityProps> {
  static create(props: CartEntityProps) {
    return new CartEntity({
      id: props.id || undefined, // базковый id, пока его не знаем
      props: {
        isFrozen: props.isFrozen,
        userId: props.userId,
        region: props.region,
        cartItems: props.cartItems,
        cartStep: props.cartStep,
      },
    });
  }

  /**
   * Валидация корзины
   * только синхронные проверки
   * хотим, чтоб кривая корзина не смогла создаться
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

    // проверяем свойства
    const requiredProps = ["userId", "region"];
    for (const prop of requiredProps) {
      checkProp(this.props[prop], prop, (value) => Boolean(value));
    }
  }
}
