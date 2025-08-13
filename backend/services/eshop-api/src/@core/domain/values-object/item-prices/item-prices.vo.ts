import { ValuesObject } from "@lib/domain/vo.base";
import { CurrencyVO } from "../currency/currency.vo";
import { RegionVO } from "../region/region.vo";

export interface ItemPricesVOProps {
  id: number;
  retailPrice: number;
  distributorPrice: number;
  available: boolean;
  currency: CurrencyVO;
  region: RegionVO;
}

export class ItemPricesVO extends ValuesObject<ItemPricesVOProps> {
  public get getAll() {
    return {
      retailPrice: this.props.retailPrice,
      distributorPrice: this.props.distributorPrice,
      available: this.props.available,
      currency: this.props.currency,
      region: this.props.region,
    };
  }

  public get retailPrice() {
    return this.props.retailPrice;
  }

  public get distributorPrice() {
    return this.props.distributorPrice;
  }

  public get available() {
    return this.props.available;
  }

  public get currency() {
    return this.props.currency;
  }

  public get region() {
    return this.props.region;
  }
}
