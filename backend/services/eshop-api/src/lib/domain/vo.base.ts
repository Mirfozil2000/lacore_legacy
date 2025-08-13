import { AggregateID } from './entity.base';

export interface BaseValueObjectProps {
  id: AggregateID;
}

export abstract class ValuesObject<Props extends BaseValueObjectProps> {
  protected readonly _id: AggregateID;

  constructor(protected readonly props: Props) {
    this._id = props.id;
  }

  public get id(): AggregateID {
    return this._id;
  }
}
