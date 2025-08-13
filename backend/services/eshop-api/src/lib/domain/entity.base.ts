import {
  ArgumentInvalidException,
  ArgumentNotProvidedException,
  EntityIdAlreadyCreatedException,
} from "@lib/exception";
import { Guard } from "../guard";

// Наша идшка в бд
export type AggregateID = number;

export interface BaseEntityProps {
  // ID-шка из базы
  id: AggregateID;
}

export interface CreateEntityProps<T> extends Partial<BaseEntityProps> {
  props: T;
}

export abstract class Entity<EntityProps> {
  protected _id: AggregateID;

  constructor({ props, id }: CreateEntityProps<EntityProps>) {
    this.validateProps(props);
    this.props = props;

    if (id) {
      this.setId(id);
    }

    this.validate();
  }

  protected readonly props: EntityProps;

  static isEntity(entity: unknown): entity is Entity<unknown> {
    return entity instanceof Entity;
  }

  public get id(): AggregateID {
    return this._id;
  }

  /**
   * Меняем ID сущности
   */
  public setId(id: AggregateID): void {
    if (this._id) {
      throw new EntityIdAlreadyCreatedException({
        message: "entity_id_already_created",
      });
    }

    this._id = id;
  }

  public setProp({ propName, value }): void {
    this.validateProps({ ...this.props, [propName]: value });
    this.props[propName] = value;
  }

  /**
   * Классическая проверка, что две сущности одинаковые (у нас по id)
   * @param object Entity
   */
  public equals(object?: Entity<EntityProps>): boolean {
    if (object === null || object === undefined) {
      return false;
    }

    if (this === object) {
      return true;
    }

    if (!Entity.isEntity(object)) {
      return false;
    }

    return this.id ? this.id === object.id : false;
  }

  /**
   * Возвращает копию свойств сущности
   * @return {*}  {Props & EntityProps}
   * @memberof Entity
   */
  public getProps(): EntityProps & BaseEntityProps {
    const propsCopy = {
      id: this._id,
      ...this.props,
    };

    return Object.freeze(propsCopy);
  }

  /*
    Валидация свойств сущности (заполнены ли все обязательные поля)
    запускается в конструкторе и в репозитории перед сохранением в бд
  */
  protected abstract validate(): void;

  private validateProps(props: EntityProps): void {
    if (Guard.isEmpty(props)) {
      throw new ArgumentNotProvidedException({ message: "entity_props_empty" });
    }

    if (typeof props !== "object") {
      throw new ArgumentInvalidException({
        message: "entity_props_not_object",
      });
    }
  }
}
