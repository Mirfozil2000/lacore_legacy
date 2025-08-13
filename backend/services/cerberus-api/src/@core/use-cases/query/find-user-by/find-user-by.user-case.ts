import { Injectable } from '@nestjs/common';
import { FindUserByQuery, FindUserByResponseDto } from './find-user-by.query';
import { classValidatorErrorParser } from '@core/helpers';
import { UserRepository } from '@core/domain/repository';
import { QueryProps } from '@lib/domain/query.base';
import {
  TokenVerifyEntity,
  UserEntity,
  UserEntityResponse,
} from '@core/domain/entities';
import { UserMapper } from '@core/domain/repository/user/user.mapper';

@Injectable()
export class FindUserByUseCase {
  constructor(
    private userRepository: UserRepository,
    private userMapper: UserMapper,
  ) {}

  async execute(
    request: QueryProps<FindUserByQuery>,
  ): Promise<FindUserByResponseDto> {
    try {
      const query = new FindUserByQuery({
        ...request,
      });
      await query.validate();

      if (query.email) {
        return { user: await this.findByEmail(String(query.email)) };
      } else if (query.phonenumber) {
        return {
          user: await this.findByPhonenumber(String(query.phonenumber)),
        };
      } else if (query.accessToken) {
        return {
          user: await this.findByAccessToken(query.accessToken),
        };
      }

      return { user: await this.findById(query.userId) };
    } catch (err) {
      classValidatorErrorParser(err, 'find_user_by_query_props_not_provided');
    }
  }

  findByEmail(email: string) {
    return this.mapToResponse(this.userRepository.findByEmail(email));
  }

  findByPhonenumber(phonenumber: string) {
    return this.mapToResponse(this.userRepository.findByPhone(phonenumber));
  }

  findById(id: number) {
    return this.mapToResponse(this.userRepository.findById(id));
  }

  findByAccessToken(accessToken: string) {
    const { userId } = TokenVerifyEntity.payload<{ userId: string }>(
      accessToken,
    );

    return this.mapToResponse(
      this.userRepository.findById(parseInt(userId, 10)),
    );
  }

  private async mapToResponse(
    val: Promise<UserEntity | null>,
  ): Promise<UserEntityResponse | null> {
    const result = await val;

    if (result) {
      return this.userMapper.toResponse(result);
    }

    return null;
  }
}
