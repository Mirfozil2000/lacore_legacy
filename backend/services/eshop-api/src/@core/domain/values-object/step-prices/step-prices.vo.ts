import { ValuesObject } from "@lib/domain/vo.base";
import { CurrencyVO } from "../currency/currency.vo";
import { RegionVO } from "../region/region.vo";

export interface StepsPricesVOProps {
  id: number;
  retailPrice: number;
  distributorPrice: number;
  currency: CurrencyVO;
  region: RegionVO;
}

export class StepsPricesVO extends ValuesObject<StepsPricesVOProps> {
  public get getAll() {
    return {
      retailPrice: this.props.retailPrice,
      distributorPrice: this.props.distributorPrice,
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

  public get currency() {
    return this.props.currency;
  }

  public get region() {
    return this.props.region;
  }
}
