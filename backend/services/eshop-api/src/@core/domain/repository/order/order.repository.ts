import { Prisma, Orders } from "@prisma/client";
import { RepositoryBase, Transact } from "@lib/domain/repository.base";
import { Injectable } from "@nestjs/common";
import { Guard } from "@lib/guard";
import {
  CannotCreateEntityException,
  CannotUpdateEntityException,
} from "@lib/exception";
import { DB } from "@core/db/prisma.service";
import { OrderEntity } from "@core/domain/entity";
import { OrderMapper } from "./order.mapper";
import { ApproveCodes, OrderDbRecordFullType } from "./order.mapper-types";
import { getOrderSelectObject } from "./order.helpers";
import { YearMonth } from "@core/use-cases/helpers";
import { nanoid } from "nanoid";
import {
  CANCELED_ORDER_STATUS_ID,
  IN_PROCESS_AT_WAREHOUSE_ORDER_STATUS_ID,
  PAID_ORDER_STATUS_ID,
  SENT_BY_SDEK_ORDER_STATUS_ID,
  UNPAID_ORDER_STATUS_ID,
} from "@lib/constants";
@Injectable()
export class OrderRepository implements RepositoryBase<OrderEntity> {
  constructor(
    private prisma: DB,
    private mapper: OrderMapper,
    private yearMonth: YearMonth
  ) {}
  private async findOneByParams(
    params: {
      name: keyof Orders;
      value: string | number;
    }[],
    isFullOrder = true,
    tx?: Transact
  ): Promise<OrderEntity | null> {
    const where: Prisma.OrdersWhereUniqueInput = params.reduce((acc, param) => {
      return {
        ...acc,
        [param.name]: param.value,
      };
    }, {}) as unknown as Prisma.OrdersWhereUniqueInput;

    const result: OrderDbRecordFullType = await (
      tx || this.prisma
    ).orders.findUnique({
      where,
      select: getOrderSelectObject({ isFullOrder }),
    });
    if (!result || Guard.isEmpty(result)) return null;

    return await this.mapper.toEntity(result);
  }

  public async create(
    entity: OrderEntity,
    tx?: Transact
  ): Promise<OrderEntity> {
    const { orderItems, orderStep, orderStatus, ...orderDbObject } =
      this.mapper.toDatabase(entity);
    const isFullOrder = true;

    const createdOrder = await (tx || this.prisma).orders.create({
      data: {
        user_id: orderDbObject.user_id,
        region_id: orderDbObject.region_id,
        currency_id: orderDbObject.currency_id,
        delivery_type_slug: orderDbObject.delivery_type_slug,
        delivery_price: orderDbObject.delivery_price,
        delivery_adress: orderDbObject.delivery_adress,
        recepient_surname: orderDbObject.recepient_surname,
        total_amount: orderDbObject.total_amount,
        recepient_middlename: orderDbObject.recepient_middlename,
        recepient_name: orderDbObject.recepient_name,
        recepient_phonenumber: orderDbObject.recepient_phonenumber,
        year_month: this.yearMonth.now(),
        OrderItems: {
          create: orderItems?.map((item) => ({
            quantity: item.quantity,
            bonus: item.bonus,
            distributor_price: item.distributor_price,
            retail_price: item.retail_price,
            item_id: item.item_id,
            currency_id: item.currency_id,
          })),
        },
        OrderStep: orderStep?.length
          ? {
              create: {
                step_id: orderStep[0].step_id,
                currency_id: orderStep[0].currency_id,
                distributor_price: orderStep[0].distributor_price,
                retail_price: orderStep[0].retail_price,
                OrderStepItemsByGroups: {
                  createMany: {
                    data: orderStep[0].itemsByGroup.map(
                      ({ groupId, itemId }) => ({
                        group_id: groupId,
                        item_id: itemId,
                      })
                    ),
                  },
                },
              },
            }
          : undefined,
        OrderStatuses: { create: orderStatus },
      },
      select: getOrderSelectObject({ isFullOrder }),
    });

    if (createdOrder && !Guard.isEmpty(createdOrder)) {
      return this.mapper.toEntity(createdOrder);
    }
    throw new CannotCreateEntityException({
      message: "cannot_create_order",
      metadata: { orderItems, orderStep, ...orderDbObject },
    });
  }

  public async update(
    entity: OrderEntity,
    tx?: Transact,
    transactionId?: string
  ): Promise<OrderEntity> {
    try {
      // изменяется пока только transactionId
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { orderItems, orderStep, orderStatus, id, ...orderDbObject } =
        this.mapper.toDatabase(entity);
      const result: OrderDbRecordFullType = await (
        tx || this.prisma
      ).orders.update({
        where: { id },
        data: { transaction_id: transactionId },
        select: getOrderSelectObject({ isFullOrder: true }),
      });
      if (result && !Guard.isEmpty(result)) {
        return this.mapper.toEntity(result);
      }
      throw new CannotUpdateEntityException({
        message: "cannot_update_order",
        metadata: orderDbObject,
      });
    } catch (error) {
      console.log(error);
    }
  }

  public async addWalletHistoryToOrder(
    {
      orderId,
      walletHistoryId,
    }: {
      orderId: number;
      walletHistoryId: number;
    },
    tx?: Transact
  ) {
    const result = await (tx || this.prisma).ordersWalletHistory.create({
      data: { order_id: orderId, wallet_history_id: walletHistoryId },
    });

    if (result && !Guard.isEmpty(result)) {
      return;
    }
    throw new CannotUpdateEntityException({
      message: "cannot_create_order_wallet_history",
      metadata: result,
    });
  }

  public async findById(
    {
      orderId,
      userId,
      regionId,
      isFullOrder,
    }: {
      orderId: number;
      userId: number;
      regionId: number;
      isFullOrder: boolean;
    },
    tx?: Transact
  ): Promise<OrderEntity | null> {
    return await this.findOneByParams(
      [
        { name: "id", value: orderId },
        { name: "user_id", value: userId },
        { name: "region_id", value: regionId },
      ],
      isFullOrder,
      tx
    );
  }

  public async changeStatus(
    params: {
      orderId: number;
      userId: number;
      regionId: number;
      statusId: number;
    },
    tx?: Transact
  ) {
    await (tx || this.prisma).orderStatuses.create({
      data: { order_id: params.orderId, status_id: params.statusId },
    });
    return this.findById({ ...params, isFullOrder: true }, tx || this.prisma);
  }

  public async getCurrentOrderStatusByOrderId(
    {
      orderId,
      userId,
      regionId,
    }: {
      orderId: number;
      userId: number;
      regionId: number;
    },
    tx?: Transact
  ): Promise<{ statusId: number; statusSlug: string }> {
    const res = await (tx || this.prisma).orders.findUnique({
      where: { id: orderId, user_id: userId, region_id: regionId },
      select: {
        OrderStatuses: {
          orderBy: [{ created_at: "desc" }],
          include: { Status: true },
        },
      },
    });
    return {
      statusId: res.OrderStatuses[0].Status.id,
      statusSlug: res.OrderStatuses[0].Status.slug,
    };
  }

  public async findAll({
    userId,
    regionId,
    offset = 0,
    limit = undefined,
    fromDate,
    toDate,
  }: {
    userId: number;
    regionId: number;

    offset?: number;
    limit?: number;
    fromDate?: number;
    toDate?: number;
  }): Promise<OrderEntity[]> {
    const resultArray: OrderDbRecordFullType[] =
      await this.prisma.orders.findMany({
        orderBy: [{ created_at: "desc" }],
        take: limit,
        skip: offset,
        where: {
          user_id: userId,
          region_id: regionId,
          year_month: { gte: fromDate, lte: toDate },
        },
        select: getOrderSelectObject({ isFullOrder: false }),
      });

    if (!resultArray.length) return [];
    if (!resultArray?.length || Guard.isEmpty(resultArray[0])) {
      return null;
    }

    return Promise.all([
      ...resultArray.map((dbRec) => this.mapper.toEntity(dbRec)),
    ]);
  }

  public async countAll({
    userId,
    fromDate,
    toDate,
  }: {
    userId: number;

    fromDate?: number;
    toDate?: number;
  }): Promise<number> {
    const resultNumber = await this.prisma.orders.count({
      where: { user_id: userId, year_month: { gte: fromDate, lte: toDate } },
    });

    return resultNumber;
  }

  public async findByUserAndStepId({
    userId,
    stepId,
    yearMonth,
  }: {
    userId: number;
    stepId: number;
    yearMonth: number;
  }): Promise<OrderEntity> {
    const result = await this.prisma.orders.findFirst({
      where: {
        user_id: userId,
        year_month: yearMonth,
        OrderStep: { some: { step_id: stepId } },
        NOT: [
          {
            OrderStatuses: {
              some: { Status: { id: IN_PROCESS_AT_WAREHOUSE_ORDER_STATUS_ID } },
            },
          },
          {
            OrderStatuses: {
              some: { Status: { id: SENT_BY_SDEK_ORDER_STATUS_ID } },
            },
          },
          {
            OrderStatuses: {
              some: { Status: { id: CANCELED_ORDER_STATUS_ID } },
            },
          },
        ],
      },
      include: {
        OrderStatuses: {
          orderBy: [{ created_at: "desc" }],
          include: {
            Status: true,
          },
        },
      },
    });

    return this.mapper.toEntity(result);
  }

  public async createCodeToApprove(args: {
    user_id: number;
    order_without_step_id: number;
    order_with_step_id: number;
  }): Promise<ApproveCodes> {
    const code = nanoid(16);
    return this.prisma.approveCodesToDeleteTwoOrders.create({
      data: { code, ...args },
    });
  }

  public async findApprovalCode(args: {
    user_id: number;
    order_with_step_id: number;
    order_without_step_id: number;
    is_used: boolean;
  }): Promise<ApproveCodes | null> {
    return this.prisma.approveCodesToDeleteTwoOrders.findFirst({
      where: args,
    });
  }

  public async findCodeToApprove(id: number): Promise<ApproveCodes> {
    return this.prisma.approveCodesToDeleteTwoOrders.findUnique({
      where: { id },
    });
  }

  public async setApproveCodeUsed(id: number): Promise<ApproveCodes> {
    return this.prisma.approveCodesToDeleteTwoOrders.update({
      where: { id },
      data: { is_used: true },
    });
  }
}
