import { ValuesObject } from "@lib/domain/vo.base";
import { RegionVO } from "../region/region.vo";

export interface ItemPersonalPointsVOProps {
  id: number;
  personalPoints: number;
  region: RegionVO
}

export class ItemPersonalPointsVO extends ValuesObject<ItemPersonalPointsVOProps> {
  public get personalPoints() {
    return this.props.personalPoints;
  }

  public get region() {
    return this.props.region;
  }
}
