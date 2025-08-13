import { ValuesObject } from '@lib/domain/vo.base';

export interface SeriesVOProps {
  id: number;
  slug?: string;
}

export class SeriesVO extends ValuesObject<SeriesVOProps> {
  public get slug() {
    return this.props.slug;
  }
}
