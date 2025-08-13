import { ValuesObject } from '@lib/domain/vo.base';

export interface CatalogVOProps {
  id: number;
  slug?: string;
}

export class CatalogVO extends ValuesObject<CatalogVOProps> {
  public get slug() {
    return this.props.slug;
  }
}
