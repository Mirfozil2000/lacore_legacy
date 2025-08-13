import { Injectable } from "@nestjs/common";
import { classValidatorErrorParser } from "@core/helpers";
import { QueryProps } from "@lib/domain/query.base";
import { GetUsersPersonalPointsByDateQuery } from "./get-users-personal-points-by-date.query";
import { UsersPersonalPointsRepository } from "@core/domain/repository";
import { UsersPersonalPointsMapper } from "@core/domain/repository/users-personal-points/users-personal-points.mapper";

@Injectable()
export class GetUsersPersonalPointsByDateUseCase {
  constructor(
    private usersPPRepo: UsersPersonalPointsRepository,
    private mapper: UsersPersonalPointsMapper
  ) {}

  async execute(request: QueryProps<GetUsersPersonalPointsByDateQuery>) {
    try {
      const query = new GetUsersPersonalPointsByDateQuery({ ...request });
      await query.validate();
      const entity = await this.usersPPRepo.findByUserIdAndDate({ ...query });

      if (entity === null) return null;
      return this.mapper.toResponse(entity);
    } catch (err) {
      classValidatorErrorParser(
        err,
        "get_users_personal_points_by_date_use_case"
      );
    }
  }
}
