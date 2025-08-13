import { Injectable } from '@nestjs/common';
import {
  CreateVerifyTokenCommand,
  CreateVerifyTokenResponseDto,
} from './create-verfiy-token.command';
import { CommandProps } from '@lib/domain/command.base';
import { TokenVerifyRepository } from '@core/domain/repository/token-verify/token-verify.repository';
import { TokenVerifyEntity } from '@core/domain/entities';
import { classValidatorErrorParser } from '@core/helpers';

@Injectable()
export class CreateVerifyTokenUseCase {
  constructor(private tokenVerifyRepository: TokenVerifyRepository) {}

  async execute(
    request: CommandProps<CreateVerifyTokenCommand>,
  ): Promise<CreateVerifyTokenResponseDto> {
    try {
      const command = new CreateVerifyTokenCommand({
        ...request,
      });
      await command.validate();

      const tokenVerify = TokenVerifyEntity.create({
        payload: request.payload,
      });

      await this.tokenVerifyRepository.create(tokenVerify);

      return {
        token: tokenVerify.getProps().token,
      };
    } catch (err) {
      classValidatorErrorParser(err, 'create_verify_token');
    }
  }
}
