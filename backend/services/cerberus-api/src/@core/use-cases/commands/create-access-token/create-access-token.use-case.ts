import { Injectable } from '@nestjs/common';
import {
  CreateAccessTokenCommand,
  CreateAccessTokenResponseDto,
} from './create-access-token.command';
import { CommandProps } from '@lib/domain/command.base';
import { classValidatorErrorParser } from '@core/helpers';
import { CredentialRepository, UserRepository } from '@core/domain/repository';
import { UserDoesNotExistException } from '@core/errors';
import { Guard } from '@lib/guard';
import { CredentialEntity, TokenVerifyEntity } from '@core/domain/entities';
import { ConfirmVerifyTokenUseCase } from '../confirm-verify-token/confirm-verify-token.use-case';

@Injectable()
export class CreateAccessTokenUseCase {
  constructor(
    private userRepository: UserRepository,
    private credentialRepository: CredentialRepository,
    private confirmVerifyToken: ConfirmVerifyTokenUseCase,
  ) {}

  async execute(
    request: CommandProps<CreateAccessTokenCommand>,
  ): Promise<CreateAccessTokenResponseDto> {
    try {
      const command = new CreateAccessTokenCommand({
        ...request,
      });

      await command.validate();

      if (command.login && command.password) {
        return await this.byLoginAndPassword({
          login: command.login,
          password: command.password,
          session: command.session,
        });
      }

      if (command.refreshToken) {
        return await this.byRefreshToken({
          refreshToken: command.refreshToken,
          session: command.session,
        });
      }

      if (command.userId) {
        return await this.byUserId({
          userId: command.userId,
          session: command.session,
        });
      }

      return await this.byCkey({
        ckey: command.ckey,
        session: command.session,
      });
    } catch (err) {
      classValidatorErrorParser(err, 'create-access-token');
    }
  }

  private async byUserId({
    userId,
    session,
  }: {
    userId: number;
    session: string;
  }): Promise<CreateAccessTokenResponseDto> {
    if (!userId) {
      throw new UserDoesNotExistException({
        message: 'user_does_not_exist',
        metadata: {
          userId,
        },
      });
    }

    const credential = CredentialEntity.create({
      session,
      userId,
      payload: {
        userId,
        session,
      },
    });

    await this.credentialRepository.create(credential);

    return {
      accessToken: credential.generateAccessToken(),
      refreshToken: credential.getProps().refreshToken,
    };
  }

  private async byRefreshToken({
    refreshToken,
    session,
  }: {
    refreshToken: string;
    session: string;
  }): Promise<CreateAccessTokenResponseDto> {
    const { userId } = TokenVerifyEntity.payload<{ userId: string }>(
      refreshToken,
    );

    const credentials = await this.credentialRepository.findByUserId(
      Number(userId),
    );

    const find = credentials.find(
      (credential) => credential.getProps().refreshToken === refreshToken,
    );

    if (find) {
      const credential = CredentialEntity.create({
        id: find.getProps().id,
        session,
        userId: find.getProps().userId,
        payload: {
          userId: find.getProps().userId,
          session,
        },
      });

      await this.credentialRepository.update(credential);
      // TODO: раскоментить!!!
      // await this.credentialRepository.delete(find.getProps().id);

      return {
        accessToken: credential.generateAccessToken(),
        refreshToken: credential.getProps().refreshToken,
      };
    }

    throw new UserDoesNotExistException({
      message: 'user_does_not_exist',
      metadata: {
        refreshToken,
      },
    });
  }

  private async byLoginAndPassword({
    login,
    password,
    session,
  }: {
    login: string;
    password: string;
    session: string;
  }): Promise<CreateAccessTokenResponseDto> {
    const userByLogin = await this.userRepository.findByLogin(login);

    if (
      !userByLogin ||
      Guard.isEmpty(userByLogin) ||
      !userByLogin.comparePassword(password)
    ) {
      throw new UserDoesNotExistException({
        message: 'user_does_not_exist',
        metadata: {
          login,
        },
      });
    }

    const credential = CredentialEntity.create({
      session,
      userId: userByLogin.getProps().id,
      payload: {
        userId: userByLogin.getProps().id,
        uid: userByLogin.getProps().uid,
        session,
      },
    });

    await this.credentialRepository.create(credential);

    return {
      accessToken: credential.generateAccessToken(),
      refreshToken: credential.getProps().refreshToken,
    };
  }

  private async byCkey({
    ckey,
    session,
  }: {
    ckey: string;
    session: string;
  }): Promise<CreateAccessTokenResponseDto> {
    const { verify } = await this.confirmVerifyToken.execute({
      token: ckey,
      sessionId: session,
    });

    if (verify) {
      const { userId } = TokenVerifyEntity.payload<{ userId: string }>(ckey);
      const user = await this.userRepository.findById(Number(userId));

      if (!Guard.isEmpty(user) && user) {
        const credential = CredentialEntity.create({
          session,
          userId: user.getProps().id,
          payload: {
            userId: user.getProps().id,
            uid: user.getProps().uid,
            session,
          },
        });

        await this.credentialRepository.create(credential);

        return {
          accessToken: credential.generateAccessToken(),
          refreshToken: credential.getProps().refreshToken,
        };
      }
    }

    throw new UserDoesNotExistException({
      message: 'user_does_not_exist',
      metadata: {
        ckey,
      },
    });
  }
}
