import { ValuesObject } from "@lib/domain/vo.base";

export interface CurrencyVOProps {
  id: number;
  slug?: string;
}

export class CurrencyVO extends ValuesObject<CurrencyVOProps> {
  public get slug() {
    return this.props.slug;
  }
}
