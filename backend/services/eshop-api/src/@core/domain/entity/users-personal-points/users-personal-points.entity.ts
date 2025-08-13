import { Entity } from "@lib/domain/entity.base";
import { ArgumentInvalidException } from "@lib/exception";
import { UsersPersonalPointsEntityProps } from "./users-personal-points.types";

/* Домен сущности суммы баллов юзера в конкретном месяце */
export class UsersPersonalPointsEntity extends Entity<UsersPersonalPointsEntityProps> {
  static create(props: UsersPersonalPointsEntityProps) {
    return new UsersPersonalPointsEntity({
      id: undefined, // базковый id, пока его не знаем
      props: {
        userId: props.userId,
        region: props.region,
        personalPoints: props.personalPoints,
        yearMonth: props.yearMonth,
        createdAt: props.createdAt,
      },
    });
  }
  /**
   * Валидация записи
   * только синхронные проверки
   * хотим, чтоб кривая запись не смогла создаться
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

    checkProp(
      this.props["personalPoints"],
      "personalPoints",
      (value) => typeof value === "number" && value >= 0
    );

    // проверяем свойства
    const requiredProps = ["userId", "yearMonth"];
    for (const prop of requiredProps) {
      checkProp(this.props[prop], prop, (value) => Boolean(value));
    }
  }
}
