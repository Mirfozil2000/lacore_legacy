import { ValuesObject } from '@lib/domain/vo.base';

export interface GenderVOProps {
  id: number;
  slug?: string;
}

export class GenderVO extends ValuesObject<GenderVOProps> {
  public get slug() {
    return this.props.slug;
  }
}
