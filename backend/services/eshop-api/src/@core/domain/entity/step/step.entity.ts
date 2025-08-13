import { Entity } from "@lib/domain/entity.base";
import type { StepEntityProps } from "./step.types";
import { ArgumentInvalidException } from "@lib/exception";
import { isValidId } from "@core/helpers";
import { isNumber, isString } from "class-validator";

/* Домен сущности шага */
export class StepEntity extends Entity<StepEntityProps> {
  static create(props: StepEntityProps) {
    return new StepEntity({
      id: undefined, // базковый id, пока его не знаем
      props: {
        code: props.code,
        bonusPrice: props.bonusPrice,
        step: props.step,
        items: props.items,
        prices: props.prices,
      },
    });
  }

  /**
   * Валидация шага
   * только синхронные проверки
   * хотим, чтоб кривой айтем не смог создаться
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

    this.props.prices.forEach((priceObj) => {
      checkProp(
        priceObj.distributorPrice,
        "distributor_price",
        (value) => isNumber(value) && value > 0
      );
      checkProp(
        priceObj.retailPrice,
        "retail_price",
        (value) => isNumber(value) && value > 0
      );
      checkProp(priceObj.currency.id, "currency_id", (value) =>
        isValidId(value)
      );
      checkProp(priceObj.region.id, "region_id", (value) => isValidId(value));
    });

    this.props.items.forEach(({ items }) => {
      items.forEach((item) => {
        checkProp(item.itemId, "id", (value) => isValidId(value));
        checkProp(item.code, "code", (value) => isString(value));
        checkProp(item.name, "name", (value) => isString(value));
      });
    });

    checkProp(
      this.props.bonusPrice,
      "bonusPrice",
      (value) => isNumber(value) && value > 0 && value < 10000
    );

    const requiredProps = ["code", "bonusPrice", "step"];
    for (const prop of requiredProps) {
      checkProp(this.props[prop], prop, (value) => Boolean(value));
    }
  }
}
