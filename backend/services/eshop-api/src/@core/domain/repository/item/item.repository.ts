import { Prisma, Items } from "@prisma/client";
import { RepositoryBase } from "@lib/domain/repository.base";
import { Injectable } from "@nestjs/common";
import { Guard } from "@lib/guard";
import {
  CannotCreateEntityException,
  CannotUpdateEntityException,
} from "@lib/exception";
import { DB } from "@core/db/prisma.service";
import { ItemEntity } from "@core/domain/entity";
import { ItemMapper } from "./item.mapper";
import { ItemDbRecordFullType } from "./item.mapper-types";
import { RU_REGION_ID } from "@lib/constants";
import { getItemSelectObject } from "./item.helpers";
import { randomize } from "@lib/utils/randomiseArray";

@Injectable()
export class ItemRepository implements RepositoryBase<ItemEntity> {
  constructor(private prisma: DB, private mapper: ItemMapper) {}

  private async findOneByParams(
    params: {
      name: keyof Items;
      value: string | number;
    }[],
    regionId: number,
    isFullItem = true
  ): Promise<ItemEntity | null> {
    const where: Prisma.ItemsWhereUniqueInput = params.reduce((acc, param) => {
      return {
        ...acc,
        [param.name]: param.value,
      };
    }, {}) as unknown as Prisma.ItemsWhereUniqueInput;

    const result: ItemDbRecordFullType = await this.prisma.items.findUnique({
      where: { ...where, ItemsPrices: { some: { region_id: regionId } } },
      select: getItemSelectObject({ regionId, isFullObject: isFullItem }),
    });

    if (!result || Guard.isEmpty(result)) {
      return null;
    }

    const mapped = await this.mapper.toEntity(result);

    return mapped;
  }

  public async create(entity: ItemEntity): Promise<ItemEntity> {
    const databaseObject = this.mapper.toDatabase(entity);

    const createdItem = await this.prisma.items.create({
      data: {
        ...databaseObject,
        ItemsPrices: {
          create: this.mapper.toDatabasePrices(entity.getProps().prices),
        },
        ItemsPersonalPoints: {
          create: this.mapper.toDatabasePersonalPoints(
            entity.getProps().personalPoints
          ),
        },
      },
      select: getItemSelectObject({
        regionId: RU_REGION_ID,
        isFullObject: true,
      }),
    });

    if (createdItem && !Guard.isEmpty(createdItem)) {
      return this.mapper.toEntity(createdItem);
    }

    throw new CannotCreateEntityException({
      message: "cannot_create_item",
      metadata: databaseObject,
    });
  }

  public async update(entity: ItemEntity): Promise<ItemEntity> {
    const databaseObject = this.mapper.toDatabase(entity);

    const result = await this.prisma.items.update({
      where: { id: databaseObject.id },
      data: { ...databaseObject }, // обновление пока без цен и фильтров
      select: getItemSelectObject({
        regionId: RU_REGION_ID,
        isFullObject: true,
      }),
    });

    if (result && !Guard.isEmpty(result)) {
      return this.mapper.toEntity(result);
    }

    throw new CannotUpdateEntityException({
      message: "cannot_update_item",
      metadata: databaseObject,
    });
  }

  public async findByCode({
    code,
    regionId,
  }: {
    code: string;
    regionId: number;
  }): Promise<ItemEntity | null> {
    return await this.findOneByParams(
      [{ name: "code", value: code }],
      regionId
    );
  }

  public async findIdsByCodes({
    codes,
    regionId,
  }: {
    codes: string[];
    regionId: number;
  }): Promise<{ id: number; code: string }[]> {
    return this.prisma.items.findMany({
      where: {
        code: { in: codes },
        ItemsPrices: {
          some: { region_id: regionId, available: true },
        },
      },
      select: { id: true, code: true },
    });
  }

  public async getItemsByFilter({
    price,
    catalogSlug,
    regionId,
    limit,
    ids,
    codes,
    offset = 0,
    getFullItems = false,
  }: {
    regionId: number;
    price?: {
      from?: number;
      to?: number;
    };
    catalogSlug?: string;
    limit?: number;
    offset?: number;
    ids?: number[];
    codes?: string[];
    getFullItems?: boolean;
  }): Promise<ItemEntity[]> {
    const resultArray = await this.prisma.items.findMany({
      take: limit,
      skip: offset,
      where: {
        id: { in: ids },
        code: { in: codes },
        Catalog: { slug: catalogSlug },
        ItemsPrices: {
          some: { retail_price: { gte: price?.from, lte: price?.to } },
        },
      },
      select: getItemSelectObject({ regionId, isFullObject: getFullItems }),
    });

    if (!resultArray.length || Guard.isEmpty(resultArray[0])) {
      return null;
    }

    const result = await Promise.all([
      ...resultArray.map((dbRec) => this.mapper.toEntity(dbRec)),
    ]);

    return result;
  }

  public async getItemsPointsByIdOrCode({
    regionId,
    ids,
    codes,
  }: {
    regionId: number;
    ids?: number[];
    codes?: string[];
  }): Promise<
    {
      id: number;
      code: string;
      points?: number | null;
    }[]
  > {
    const resultArray = await this.prisma.items.findMany({
      where: { id: { in: ids }, code: { in: codes } },
      select: {
        id: true,
        code: true,
        ItemsPersonalPoints: {
          where: { region_id: regionId },
          select: { personal_points: true },
        },
      },
    });

    if (!resultArray.length || Guard.isEmpty(resultArray[0])) {
      return null;
    }

    const result = await Promise.all([
      ...resultArray.map((dbRec) => ({
        id: dbRec.id,
        code: dbRec.code,
        points: dbRec.ItemsPersonalPoints[0].personal_points,
      })),
    ]);

    return result;
  }

  private async getAllIds(regionId: number): Promise<{ id: number }[]> {
    return this.prisma.items.findMany({
      where: {
        ItemsPrices: { some: { region_id: regionId, available: true } },
      },
      select: { id: true },
    });
  }

  public async findRandomItems({
    take,
    regionId,
  }: {
    take?: number;
    regionId: number;
  }): Promise<ItemEntity[]> {
    const idArray: number[] = (await this.getAllIds(regionId)).map(
      ({ id }) => id
    );

    randomize(idArray);

    const ids = [...idArray.slice(0, take)];

    const resultArray: ItemDbRecordFullType[] =
      await this.prisma.items.findMany({
        where: { id: { in: ids } },
        select: getItemSelectObject({ regionId, isFullObject: false }),
      });

    if (!resultArray.length || Guard.isEmpty(resultArray[0])) {
      return null;
    }

    const result = await Promise.all([
      ...resultArray.map((dbRec) => this.mapper.toEntity(dbRec)),
    ]);

    return result;
  }

  public async findAll({
    offset = 0,
    limit = undefined,
    regionId,
  }: {
    offset?: number;
    limit?: number;
    regionId: number;
  }): Promise<ItemEntity[]> {
    const resultArray: ItemDbRecordFullType[] =
      await this.prisma.items.findMany({
        take: limit,
        skip: offset,
        select: getItemSelectObject({ regionId, isFullObject: false }),
      });

    if (!resultArray.length || Guard.isEmpty(resultArray[0])) {
      return null;
    }

    const result = await Promise.all([
      ...resultArray.map((dbRec) => this.mapper.toEntity(dbRec)),
    ]);

    return result;
  }
}
