import { ValuesObjectCache } from "@core/cache/values-object.cache";
import { UserEntity, UserEntityResponse } from "@core/domain/entity";
import { GenderVO, RegionVO, RolesVO } from "@core/domain/values-object";
import { Mapper } from "@lib/domain/mapper.base";
import { Injectable } from "@nestjs/common";
import { Users } from "@prisma/client";

type UserSystemFields = "created_at" | "updated_at" | "deleted_at";
@Injectable()
export class UserMapper
  implements Mapper<UserEntity, Omit<Users, UserSystemFields>, unknown>
{
  constructor(private valuesObjectCache: ValuesObjectCache) {}

  toDatabase(entity: UserEntity) {
    const props = entity.getProps();

    return {
      id: props.id || undefined,
      uid: props.uid,

      name: props.name,
      surname: props.surname,
      birthday: props.birthday,
      phonenumber: props.phonenumber,
      email: props.email,

      is_ip: props.isIp,

      password: props.password,

      gender_id: props.gender.id,
      role_id: props.role.id,
      region_id: props.region.id,

      is_active: props.isActive,
      sponsor_uid: props.sponsorUid,
    };
  }

  async toEntity(dbRecord: Users): Promise<UserEntity> {
    const region = await this.valuesObjectCache.getRegion(dbRecord.region_id);
    const role = await this.valuesObjectCache.getRole(dbRecord.role_id);
    const gender = await this.valuesObjectCache.getGender(dbRecord.gender_id);

    return new UserEntity({
      props: {
        uid: dbRecord.uid,

        name: dbRecord.name,
        surname: dbRecord.surname,
        birthday: dbRecord.birthday,
        phonenumber: dbRecord.phonenumber,
        email: dbRecord.email,

        gender: new GenderVO(gender),
        region: new RegionVO(region),
        role: new RolesVO(role),

        password: dbRecord.password,

        sponsorUid: dbRecord.sponsor_uid,
        isActive: dbRecord.is_active,
        isIp: dbRecord.is_ip,
      },
      id: dbRecord.id,
    });
  }

  toResponse(entity: UserEntity): UserEntityResponse {
    return {
      uid: entity.getProps().uid,
      name: entity.getProps().name,
      surname: entity.getProps().surname,
      email: entity.getProps().email,
      phonenumber: entity.getProps().phonenumber,
      region: entity.getProps().region.slug,
      gender: entity.getProps().gender.slug,
      role: entity.getProps().role.slug,
      sponsorUid: entity.getProps().sponsorUid,
      birthday: entity.getProps().birthday,
      id: entity.getProps().id,
      isIp: entity.getProps().isIp,
    };
  }
}
