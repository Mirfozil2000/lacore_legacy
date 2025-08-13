import { customAlphabet } from 'nanoid';
import * as bcrypt from 'bcrypt';
import { Entity } from '@lib/domain/entity.base';
import type { UserEntityProps, CreateUserEntityProps } from './user.type';
import { ArgumentInvalidException } from '@lib/exception';
import { isValidEmail, isValidPhoneNumber, isValidVO } from '@core/helpers';
import { GenderVO, RegionVO, RolesVO } from '@core/domain/values-object';
import { RU_REGION_ID, USER_ROLE_DISTRIBUTOR_ID } from '@lib/constants';

const nanoid = customAlphabet(
  '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
  12,
);

/**
 * Домен сущности Пользователя
 */
export class UserEntity extends Entity<UserEntityProps> {
  static create(props: CreateUserEntityProps) {
    // создаем новый uid
    const uid = props.uid || nanoid();
    const salt = bcrypt.genSaltSync();

    // создаем пароль
    const password = bcrypt.hashSync(props.password, salt);

    return new UserEntity({
      id: undefined, // базковый id, пока его не знаем
      props: {
        uid,

        name: props.name,
        surname: props.surname,
        birthday: props.birthday,
        email: props.email,
        phonenumber: props.phonenumber,

        isIp: props.isIp,

        password,

        gender: props.gender,
        role: new RolesVO({ id: USER_ROLE_DISTRIBUTOR_ID }),
        region: new RegionVO({ id: RU_REGION_ID }),

        sponsorUid: props.sponsorUid,
        isActive: true,
      },
    });
  }

  public comparePassword(password: string): boolean {
    return bcrypt.compareSync(password, this.props.password);
  }

  public updateRegion(region: RegionVO): void {
    this.props.region = region;
  }

  public updateRole(role: RolesVO): void {
    this.props.role = role;
  }

  public updateGender(gender: GenderVO): void {
    this.props.gender = gender;
  }

  /**
   * Валидация пользователя
   * только синхронные проверки
   * хотим, чтоб кривой пользователь не смог создаться
   * и попасть в базку
   */
  protected validate(): void {
    // хелпер для проверки свойств сущности
    const checkProp = (
      prop: any,
      name: string,
      validator: (value: any) => boolean,
    ) => {
      if (!validator(prop)) {
        throw new ArgumentInvalidException({
          message: `entity_${name}_not_valid`,
        });
      }
    };

    // проверяем свойства
    checkProp(this.props.email, 'email', isValidEmail);
    checkProp(this.props.phonenumber, 'phonenumber', isValidPhoneNumber);
    checkProp(this.props.gender, 'gender', isValidVO);
    checkProp(this.props.region, 'region', isValidVO);
    checkProp(this.props.role, 'role', isValidVO);

    const requiredProps = [
      'name',
      'surname',
      'birthday',
      'email',
      'phonenumber',
      'password',
    ];
    for (const prop of requiredProps) {
      checkProp(this.props[prop], prop, (value) => Boolean(value));
    }

    // Кастомная валидация пола пользователя
    // будем считать, что в базе существуют только две записи с id 1 и 2
    if (this.props.gender.id !== 1 && this.props.gender.id !== 2) {
      throw new ArgumentInvalidException({
        message: 'gender_does_not_exist',
      });
    }

    const dateWhenYouAdult = new Date(this.props.birthday).setFullYear(
      this.props.birthday.getFullYear() + 18,
    );

    if (dateWhenYouAdult > Date.now()) {
      throw new ArgumentInvalidException({
        message: 'entity_user_not_adult',
      });
    }
  }
}
