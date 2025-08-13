import { Injectable } from '@nestjs/common';
import {
  ConfirmVerifyTokenCommand,
  ConfirmVerifyTokenResponseDto,
} from './confirm-verify-token.command';
import { CommandProps } from '@lib/domain/command.base';
import { TokenVerifyRepository } from '@core/domain/repository/token-verify/token-verify.repository';
import { Guard } from '@lib/guard';
import { TokenVerifyEntity } from '@core/domain/entities';

@Injectable()
export class ConfirmVerifyTokenUseCase {
  constructor(private tokenVerifyRepository: TokenVerifyRepository) {}

  async execute(
    request: CommandProps<ConfirmVerifyTokenCommand>,
  ): Promise<ConfirmVerifyTokenResponseDto> {
    try {
      const command = new ConfirmVerifyTokenCommand({
        ...request,
      });

      await command.validate();

      const { uid } = TokenVerifyEntity.payload<{ uid: string }>(command.token);

      const tokenVerify = await this.tokenVerifyRepository.findOneByUid(uid);

      if (!Guard.isEmpty(tokenVerify)) {
        return {
          verify: true,
          payload: tokenVerify.getPayload(),
        };
      }

      return {
        verify: false,
        payload: {},
      };
    } catch (e) {
      // нам тут ок, если прислали фейковый токен
      // либо его уже использовали, просто не даем зарегаться и все
      return {
        verify: false,
        payload: {},
      };
    }
  }
}
