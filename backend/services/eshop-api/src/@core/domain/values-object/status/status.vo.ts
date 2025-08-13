import { ValuesObject } from "@lib/domain/vo.base";

export interface StatusVOProps {
  id: number;
  slug?: string;
}

export class StatusVO extends ValuesObject<StatusVOProps> {
  public get getAll() {
    return {
      id: this.props.id,
      slug: this.props?.slug,
    };
  }
}
