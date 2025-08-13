import { ValuesObject } from "@lib/domain/vo.base";

export interface ItemDetailsVOProps {
  id: number;
  description?: string;
  composition?: string;
  usage?: string;
}

export class ItemDetailsVO extends ValuesObject<ItemDetailsVOProps> {
  public get getAll() {
    return {
      description: this.props.description,
      composition: this.props.composition,
      usage: this.props.usage,
    };
  }

  public get description() {
    return this.props.description;
  }

  public get composition() {
    return this.props.composition;
  }

  public get usage() {
    return this.props.usage;
  }
}
