import { IsEmail, IsOptional, IsJWT } from 'class-validator';
import { Query, QueryProps } from '@lib/domain/query.base';
import {
  ArgumentInvalidException,
  ArgumentNotProvidedException,
} from '@lib/exception';
import { UserEntityResponse } from '@core/domain/entities';
import { isValidPhoneNumber } from '@core/helpers';

export interface FindUserByResponseDto {
  user: UserEntityResponse | null;
}

export class FindUserByQuery extends Query {
  @IsOptional()
  @IsEmail()
  readonly email?: string;

  @IsOptional()
  readonly phonenumber?: string;

  @IsOptional()
  readonly userId?: number;

  @IsOptional()
  @IsJWT()
  readonly accessToken?: string;

  constructor(props: QueryProps<FindUserByQuery>) {
    super(props);

    this.email = props.email;
    this.phonenumber = props.phonenumber;
    this.userId = props.userId;
    this.accessToken = props.accessToken;

    if (!this.email && !this.phonenumber && !this.userId && !this.accessToken) {
      throw new ArgumentNotProvidedException({
        message: 'find_user_by_query_props_not_provided',
      });
    }

    if (
      Boolean(this.phonenumber) &&
      typeof this.phonenumber === 'string' &&
      this.phonenumber.length > 0 &&
      !isValidPhoneNumber(this.phonenumber)
    ) {
      throw new ArgumentInvalidException({
        message: 'invalid_phonenumber',
      });
    }
  }
}
