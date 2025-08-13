import { RepositoryBase, Transact } from "@lib/domain/repository.base";
import { Injectable } from "@nestjs/common";
import {
  CannotCreateEntityException,
  CannotUpdateEntityException,
} from "@lib/exception";
import { DB } from "@core/db/prisma.service";
import { StepProgressMapper } from "./step-progress.mapper";
import { StepProgressEntity } from "@core/domain/entity";
import { Guard } from "@lib/guard";
import { includeSomeFieldsInStepProgress } from "./helpers";

@Injectable()
export class StepProgressRepository
  implements RepositoryBase<StepProgressEntity>
{
  constructor(private prisma: DB, private mapper: StepProgressMapper) {}
  public async create(
    entity: StepProgressEntity,
    tx?: Transact
  ): Promise<StepProgressEntity> {
    const data = this.mapper.toDatabase(entity);
    const createdRecord = await (
      tx || this.prisma
    ).stepProgressByUserByMonth.create({
      data,
      include: includeSomeFieldsInStepProgress({
        getCurrentStepDetails: true,
        getNextStepDetails: false,
      }),
    });

    if (createdRecord && !Guard.isEmpty(createdRecord)) {
      return this.mapper.toEntity(createdRecord);
    }

    throw new CannotCreateEntityException({
      message: "cannot_create_step_progress_record",
      metadata: data,
    });
  }

  public async update(
    entity: StepProgressEntity,
    tx?: Transact
  ): Promise<StepProgressEntity> {
    const data = this.mapper.toDatabase(entity);
    const updatedRecord = await (
      tx || this.prisma
    ).stepProgressByUserByMonth.update({
      where: { id: data.id },
      data,
      include: includeSomeFieldsInStepProgress({
        getCurrentStepDetails: true,
        getNextStepDetails: false,
      }),
    });

    if (updatedRecord && !Guard.isEmpty(updatedRecord)) {
      return this.mapper.toEntity(updatedRecord);
    }

    throw new CannotUpdateEntityException({
      message: "cannot_update_step_progress_record",
      metadata: data,
    });
  }

  public async getUsersStepProgress(
    {
      userId,
      yearMonth,
      getCurrentStepDetails = false,
      getNextStepDetails = false,
    }: {
      userId: number;
      yearMonth: number;
      getCurrentStepDetails?: boolean;
      getNextStepDetails?: boolean;
    },
    tx?: Transact
  ): Promise<StepProgressEntity | null> {
    const res = await (tx || this.prisma).stepProgressByUserByMonth.findUnique({
      where: {
        user_id_year_month: {
          user_id: userId,
          year_month: yearMonth,
        },
      },
      include: includeSomeFieldsInStepProgress({
        getCurrentStepDetails,
        getNextStepDetails,
      }),
    });
    if (res === null) return null;
    return this.mapper.toEntity(res);
  }

  public async getAllByUserId(
    {
      userId,
      getCurrentStepDetails = false,
      getNextStepDetails = false,
    }: {
      userId: number;
      getCurrentStepDetails?: boolean;
      getNextStepDetails?: boolean;
      take?: number;
    },
    tx?: Transact
  ): Promise<StepProgressEntity[] | null> {
    const res = await (tx || this.prisma).stepProgressByUserByMonth.findMany({
      where: { user_id: userId },
      orderBy: [{ year_month: "desc" }],
      include: includeSomeFieldsInStepProgress({
        getCurrentStepDetails,
        getNextStepDetails,
      }),
    });
    if (res === null) return null;
    return Promise.all(res.map((result) => this.mapper.toEntity(result)));
  }
}
