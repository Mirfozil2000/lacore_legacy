import { ValuesObject } from '@lib/domain/vo.base';

interface RegionVOProps {
  id: number;
  slug?: string;
}

export class RegionVO extends ValuesObject<RegionVOProps> {
  public get slug() {
    return this.props.slug;
  }
}
