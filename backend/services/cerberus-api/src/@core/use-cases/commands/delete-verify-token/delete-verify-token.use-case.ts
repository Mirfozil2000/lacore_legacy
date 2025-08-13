import { Injectable } from '@nestjs/common';
import jwt from 'jsonwebtoken';
import { DeleteVerifyTokenCommand } from './delete-verify-token.command';
import { CommandProps } from '@lib/domain/command.base';
import { TokenVerifyRepository } from '@core/domain/repository/token-verify/token-verify.repository';
import { TokenVerifyEntity } from '@core/domain/entities';

@Injectable()
export class DeleteVerifyTokenUseCase {
  constructor(private tokenVerifyRepository: TokenVerifyRepository) {}

  async execute(
    request: CommandProps<DeleteVerifyTokenCommand>,
  ): Promise<void> {
    try {
      const command = new DeleteVerifyTokenCommand({
        ...request,
      });
      await command.validate();

      const { uid } = TokenVerifyEntity.payload<{ uid: string }>(command.token);

      await this.tokenVerifyRepository.deleteByUid(uid);
    } catch (err) {
      if (
        err instanceof jwt.TokenExpiredError ||
        err instanceof jwt.JsonWebTokenError
      ) {
        // метод не бросает исключеия, можно вызывать в catch
        await this.tokenVerifyRepository.deleteByTokenSafe(request.token);
      }
    }
  }
}
