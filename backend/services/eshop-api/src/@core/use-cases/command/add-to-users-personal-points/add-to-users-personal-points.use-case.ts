import { Injectable } from "@nestjs/common";
import { AddToUsersPersonalPointsCommand } from "./add-to-users-personal-points.command";
import { classValidatorErrorParser } from "@core/helpers";
import { CommandProps } from "@lib/domain/command.base";
import { UsersPersonalPointsRepository } from "@core/domain/repository";
import { UsersPersonalPointsEntity } from "@core/domain/entity";
import { UsersPersonalPointsMapper } from "@core/domain/repository/users-personal-points/users-personal-points.mapper";

@Injectable()
export class AddToUsersPersonalPointsUseCase {
  constructor(
    private usersPPRepo: UsersPersonalPointsRepository,
    private mapper: UsersPersonalPointsMapper
  ) {}

  async execute(
    request: CommandProps<AddToUsersPersonalPointsCommand>
  ): Promise<UsersPersonalPointsEntity> {
    try {
      const query = new AddToUsersPersonalPointsCommand({ ...request });
      await query.validate();

      const found = await this.usersPPRepo.findByUserIdAndDate(query);

      if (!found?.id) {
        const entity = await this.mapper.toEntity({
          ...query,
          id: undefined,
          user_id: query.userId,
          region_id: query.regionId,
          personal_points: 0,
          created_at: undefined,
          year_month: query.yearMonth,
        });
        await this.usersPPRepo.create(entity);
      }

      return this.usersPPRepo.changeExistingPointsInMonth({
        ...query,
        increseOrDesrease: "increment",
      });
    } catch (err) {
      classValidatorErrorParser(err, "add_to_users_personal_points_use_case");
    }
  }
}
