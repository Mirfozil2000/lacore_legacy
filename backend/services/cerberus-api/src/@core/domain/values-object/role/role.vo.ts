import { ValuesObject } from '@lib/domain/vo.base';

export interface RolesVOProps {
  id: number;
  slug?: string;
}

export class RolesVO extends ValuesObject<RolesVOProps> {
  public get slug(): string {
    return this.props.slug;
  }
}
