import { Injectable } from '@nestjs/common';
import {
  CreateUserCommand,
  CreateUserResponseDto,
} from './create-user.command';
import { CommandProps } from '@lib/domain/command.base';
import { CredentialEntity, UserEntity } from '@core/domain/entities';
import { classValidatorErrorParser } from '@core/helpers';
import { UserRepository, CredentialRepository } from '@core/domain/repository';
import {
  SponsorDoesNotExistException,
  UserAlreadyExistException,
} from '@core/errors';
import { ArgumentInvalidException } from '@lib/exception';
import { GenderVO } from '@core/domain/values-object';

@Injectable()
export class CreateUserUseCase {
  constructor(
    private userRepository: UserRepository,
    private credentialRepository: CredentialRepository,
  ) {}

  async execute(
    request: CommandProps<CreateUserCommand>,
  ): Promise<CreateUserResponseDto> {
    try {
      const command = new CreateUserCommand({
        ...request,
      });

      await command.validate();

      const genderId = await this.userRepository.getGenderIdBySlug(
        command.genderSlug,
      );

      if (!genderId) {
        throw new ArgumentInvalidException({
          message: 'gender_slug_not_found',
        });
      }

      const prepareUserToCreate = UserEntity.create({
        gender: new GenderVO({
          slug: command.genderSlug,
          id: genderId,
        }),
        name: command.name,
        surname: command.surname,
        birthday: new Date(command.birthday),
        phonenumber: command.phonenumber,
        email: command.email,
        password: command.password,
        sponsorUid: command.sponsorUid,
        isIp: false,
      });

      await this.checkUserUnique(prepareUserToCreate);

      if (prepareUserToCreate.getProps().sponsorUid) {
        this.checkIfSponsorExist(prepareUserToCreate);
      }

      const user = await this.userRepository.create(
        prepareUserToCreate,
        command.regionId,
      );

      const credential = CredentialEntity.create({
        session: command.session,
        userId: user.getProps().id,
        payload: {
          userId: user.getProps().id,
          uid: user.getProps().uid,
          session: command.session,
        },
      });

      await this.credentialRepository.create(credential);

      return {
        uid: user.getProps().uid,
        accessToken: credential.generateAccessToken(),
        refreshToken: credential.getProps().refreshToken,
      };
    } catch (err) {
      classValidatorErrorParser(err, 'create_user_command');
    }
  }

  private async checkUserUnique(user: UserEntity): Promise<void> {
    const findUserLikeThis = await Promise.all([
      this.userRepository.findByEmail(user.getProps().email),
      this.userRepository.findByPhone(user.getProps().phonenumber),
      this.userRepository.findByUid(user.getProps().uid),
    ]);

    if (findUserLikeThis.filter(Boolean).length > 0) {
      let message = '';

      switch (true) {
        case Boolean(findUserLikeThis[0]):
          message = 'email_already_exist';
          break;
        case Boolean(findUserLikeThis[1]):
          message = 'phonenumber_already_exist';
          break;
        case Boolean(findUserLikeThis[2]):
          message = 'uid_already_exist';
          break;
      }

      throw new UserAlreadyExistException({
        message,
        metadata: {
          phone: user.getProps().phonenumber,
          email: user.getProps().email,
          uid: user.getProps().uid,
        },
      });
    }
  }

  private async checkIfSponsorExist(user: UserEntity): Promise<void> {
    const sponsor = await this.userRepository.findById(
      Number.parseInt(user.getProps().sponsorUid),
    );

    if (!sponsor) {
      throw new SponsorDoesNotExistException({
        message: 'sponsor_does_not_exist',
        metadata: {
          sponsorUid: user.getProps().sponsorUid,
        },
      });
    }
  }
}
