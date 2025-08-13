import { Query, QueryProps } from "@lib/domain/query.base";
import { ArgumentNotProvidedException } from "@lib/exception";
import {
  IsArray,
  IsBoolean,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
} from "class-validator";

export class GetItemsByFilterQuery extends Query {
  @IsNumber()
  regionId: number;

  @IsOptional()
  @IsObject()
  price?: {
    from?: number;
    to?: number;
  };

  @IsString()
  @IsOptional()
  catalogSlug?: string;

  @IsNumber()
  @IsOptional()
  limit?: number;

  @IsNumber()
  @IsOptional()
  offset?: number;

  @IsArray()
  @IsOptional()
  ids?: number[];

  @IsArray()
  @IsOptional()
  codes?: string[];

  @IsBoolean()
  @IsOptional()
  getFullItems?: boolean;

  constructor(props: QueryProps<GetItemsByFilterQuery>) {
    super(props);

    this.regionId = props.regionId;
    this.price = { ...props.price };
    this.catalogSlug = props.catalogSlug;
    this.limit = props.limit;
    this.offset = props.offset;
    this.ids = props.ids;
    this.codes = props.codes;
    this.getFullItems = props.getFullItems;

    if (
      typeof this.price.to === "number" &&
      typeof this.price.from === "number" &&
      !(
        0 <= this.price?.to &&
        this.price?.to >= +this.price?.from &&
        Number.isSafeInteger(this.price.from) &&
        Number.isSafeInteger(this.price.to)
      )
    ) {
      throw new ArgumentNotProvidedException({
        message: "price.from_price.to_props_not_valid",
      });
    } else if (
      typeof this.price.to === "number" &&
      !(0 <= this.price.to && Number.isSafeInteger(this.price.to))
    ) {
      throw new ArgumentNotProvidedException({
        message: "price.to_props_not_valid",
      });
    } else if (
      typeof this.price.from === "number" &&
      !(0 <= this.price.from && Number.isSafeInteger(this.price.from))
    ) {
      throw new ArgumentNotProvidedException({
        message: "price.from_props_not_valid",
      });
    }

    if (
      typeof this.limit === "number" &&
      !(0 < this.limit && Number.isSafeInteger(this.limit))
    ) {
      throw new ArgumentNotProvidedException({
        message: "limit_props_not_valid",
      });
    }
    if (
      typeof this.offset === "number" &&
      !(0 <= this.offset && Number.isSafeInteger(this.offset))
    ) {
      throw new ArgumentNotProvidedException({
        message: "offset_props_not_valid",
      });
    }
  }
}
