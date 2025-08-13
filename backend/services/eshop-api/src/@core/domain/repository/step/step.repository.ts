import { Prisma, Steps } from "@prisma/client";
import { RepositoryBase, Transact } from "@lib/domain/repository.base";
import { Injectable } from "@nestjs/common";
import { Guard } from "@lib/guard";
import {
  CannotCreateEntityException,
  CannotUpdateEntityException,
} from "@lib/exception";
import { DB } from "@core/db/prisma.service";
import { StepMapper } from "./step.mapper";
import { StepDbRecordType } from "./step.mapper-types";
import { StepEntity } from "@core/domain/entity";

@Injectable()
export class StepRepository implements RepositoryBase<StepEntity> {
  constructor(private prisma: DB, private mapper: StepMapper) {}

  private async findOneByParams(
    params: {
      name: keyof Steps;
      value: string | number;
    }[],
    regionId: number,
    withItems = true,
    tx?: Transact
  ): Promise<StepEntity | null> {
    const where: Prisma.StepsWhereUniqueInput = params.reduce((acc, param) => {
      return {
        ...acc,
        [param.name]: param.value,
      };
    }, {}) as unknown as Prisma.StepsWhereUniqueInput;

    const result: StepDbRecordType = await (tx || this.prisma).steps.findUnique(
      {
        where: {
          ...where,
          StepsPrices: { some: { region_id: regionId, available: true } },
        },
        include: {
          StepsItemsGroups: withItems
            ? {
                include: {
                  Item: {
                    include: {
                      ItemsPrices: {
                        where: { region_id: regionId, available: true },
                      },
                      ItemsPersonalPoints: { where: { region_id: regionId } },
                      Catalog: true,
                    },
                  },
                },
              }
            : false,
          StepsPrices: true,
        },
      }
    );

    if (!result || Guard.isEmpty(result)) {
      return null;
    }
    return this.mapper.toEntity(result);
  }

  public async create(entity: StepEntity): Promise<StepEntity> {
    const databaseObject = this.mapper.toDatabase(entity);

    throw new CannotCreateEntityException({
      message: "cannot_create_step",
      metadata: databaseObject,
    });
  }

  public async update(entity: StepEntity): Promise<StepEntity> {
    const databaseObject = this.mapper.toDatabase(entity);

    throw new CannotUpdateEntityException({
      message: "cannot_update_step",
      metadata: databaseObject,
    });
  }

  public async findById({
    id,
    regionId,
  }: {
    id: number;
    regionId: number;
  }): Promise<StepEntity | null> {
    return this.findOneByParams([{ name: "id", value: id }], regionId);
  }

  public async findByCode({
    code,
    regionId,
  }: {
    code: string;
    regionId: number;
  }) {
    return this.findOneByParams([{ name: "code", value: code }], regionId);
  }

  public async findByStepNumber(
    {
      step,
      regionId,
    }: {
      step: number;
      regionId: number;
    },
    tx?: Transact
  ) {
    return this.findOneByParams(
      [{ name: "step", value: step }],
      regionId,
      true,
      tx
    );
  }

  public async findAll({
    regionId,
    withItems = false,
  }: {
    regionId: number;
    withItems?: boolean;
  }): Promise<StepEntity[]> {
    const resultArray: StepDbRecordType[] = await this.prisma.steps.findMany({
      where: {
        StepsPrices: { some: { region_id: regionId } },
      },
      orderBy: [{ step: "asc" }],
      include: {
        StepsItemsGroups: withItems
          ? { include: { Item: { include: { Catalog: true } } } }
          : false,
        StepsPrices: true,
      },
    });
    if (!resultArray.length || Guard.isEmpty(resultArray[0])) {
      return null;
    }

    const result = await Promise.all([
      ...resultArray.map((dbRec) => this.mapper.toEntity(dbRec)),
    ]);

    return result;
  }

  public async getUsersStepProgress(
    { userId, yearMonth }: { userId: number; yearMonth: number },
    tx?: Transact
  ) {
    return (tx || this.prisma).stepProgressByUserByMonth.findUnique({
      where: {
        user_id_year_month: {
          user_id: userId,
          year_month: yearMonth,
        },
      },
      include: {
        CurrentStep: {
          include: {
            StepsItemsGroups: {
              include: {
                Item: {
                  include: { ItemsPrices: true, ItemsPersonalPoints: true },
                },
              },
            },
            StepsPrices: true,
          },
        },
        NextStep: {
          include: {
            StepsItemsGroups: {
              include: {
                Item: {
                  include: { ItemsPrices: true, ItemsPersonalPoints: true },
                },
              },
            },
            StepsPrices: true,
          },
        },
      },
    });
  }
}
