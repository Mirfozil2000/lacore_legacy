import { Injectable } from "@nestjs/common";
import { CreateUsersPersonalPointsCommand } from "./create-users-personal-points.command";
import { classValidatorErrorParser } from "@core/helpers";
import { CommandProps } from "@lib/domain/command.base";
import { UsersPersonalPointsRepository } from "@core/domain/repository";
import { UsresPersonalPointsResponse } from "@core/domain/entity";
import { UsersPersonalPointsMapper } from "@core/domain/repository/users-personal-points/users-personal-points.mapper";

@Injectable()
export class CreateUsersPersonalPointsRecordUseCase {
  constructor(
    private usersPPRepo: UsersPersonalPointsRepository,
    private mapper: UsersPersonalPointsMapper
  ) {}

  async execute(
    request: CommandProps<CreateUsersPersonalPointsCommand>
  ): Promise<UsresPersonalPointsResponse> {
    try {
      const query = new CreateUsersPersonalPointsCommand({ ...request });
      await query.validate();

      const entity = await this.mapper.toEntity({
        id: undefined,
        user_id: query.userId,
        region_id: query.regionId,
        personal_points: 0,
        year_month: query.yearMonth,
        created_at: undefined,
      });

      const newRecord = await this.usersPPRepo.create(entity);
      return this.mapper.toResponse(newRecord);
    } catch (err) {
      classValidatorErrorParser(err, "create_users_personal_points_use_case");
    }
  }
}
