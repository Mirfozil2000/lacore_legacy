import { Entity } from "@lib/domain/entity.base";
import type { ItemEntityProps } from "./item.types";
import { ArgumentInvalidException } from "@lib/exception";
import { isValidId } from "@core/helpers";
import { isNumber } from "class-validator";

/* Домен сущности Айтема */
export class ItemEntity extends Entity<ItemEntityProps> {
  static create(props: ItemEntityProps) {
    if (
      !props.details.description ||
      !props.details.composition ||
      !props.details.usage
    ) {
      throw new ArgumentInvalidException({
        message: "entity_item_details_not_valid",
      });
    }

    return new ItemEntity({
      id: undefined, // базковый id, пока его не знаем
      props: {
        name: props.name,

        code: props.code,
        details: props.details,
        isNew: props.isNew,
        series: props.series,
        catalog: props.catalog,
        prices: props.prices,
        personalPoints: props.personalPoints,
      },
    });
  }

  public updateIsNew(isNew: boolean): void {
    this.props.isNew = isNew;
  }

  /**
   * Валидация айтема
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
    checkProp(this.props.catalog.id, "catalog_id", (value) => isValidId(value));
    checkProp(
      this?.props?.series?.id,
      "series_id",
      (value) => isValidId(value) || value === null || value === undefined
    );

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

    this.props.personalPoints.forEach((priceObj) => {
      checkProp(
        priceObj.personalPoints,
        "personal_points",
        (value) => isNumber(value) && value > 0 && value < 1000
      );
      checkProp(priceObj.region.id, "region_id", (value) => isValidId(value));
    });

    const requiredProps = [
      "name",
      "code",
      "catalog",
      "prices",
      "personalPoints",
    ];
    for (const prop of requiredProps) {
      checkProp(this.props[prop], prop, (value) => Boolean(value));
    }
  }
}
