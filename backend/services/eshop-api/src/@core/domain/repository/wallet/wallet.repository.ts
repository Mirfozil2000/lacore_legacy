import { RepositoryBase, Transact } from "@lib/domain/repository.base";
import { Injectable } from "@nestjs/common";
import { Guard } from "@lib/guard";
import {
  CannotCreateEntityException,
  CannotUpdateEntityException,
} from "@lib/exception";
import { DB } from "@core/db/prisma.service";
import { WalletEntity } from "@core/domain/entity";
import { WalletMapper } from "./wallet.mapper";
import { YearMonth } from "@core/use-cases/helpers";
import { CurrencyVO, WalletHistoryVO } from "@core/domain/values-object";
import { getCurrencyIdByRegionId } from "@core/domain/entity/wallet/helpers";

@Injectable()
export class WalletRepository implements RepositoryBase<WalletEntity> {
  constructor(
    private prisma: DB,
    private mapper: WalletMapper,
    private yearMonth: YearMonth
  ) {}

  public async create(
    entity: WalletEntity,
    tx?: Transact
  ): Promise<WalletEntity> {
    const data = this.mapper.toDatabase(entity);
    const createdWallet = await (tx || this.prisma).wallets.create({ data });

    if (createdWallet && !Guard.isEmpty(createdWallet)) {
      return this.mapper.toEntity(createdWallet);
    }

    throw new CannotCreateEntityException({
      message: "cannot_create_wallet",
      metadata: { data },
    });
  }
  public async update(
    entity: WalletEntity,
    tx?: Transact
  ): Promise<WalletEntity> {
    const data = this.mapper.toDatabase(entity);
    const result = await (tx || this.prisma).wallets.update({
      where: { id: data.id },
      data,
    });
    if (result && !Guard.isEmpty(result)) {
      return this.mapper.toEntity(result);
    }
    throw new CannotUpdateEntityException({
      message: "cannot_update_wallet",
      metadata: data,
    });
  }

  public async findWalletByUserId(
    {
      userId,
      regionId,
      getWalletHistory = false,
      offset,
      limit,
      ascOrDes = "asc",
    }: {
      offset?: number;
      limit?: number;
      ascOrDes?: "asc" | "desc";
      userId: number;
      regionId: number;
      getWalletHistory?: boolean;
    },
    tx?: Transact
  ): Promise<WalletEntity | null> {
    const wallet = await (tx || this.prisma).wallets.findUnique({
      where: {
        walletByUserIdAndRegionId: { user_id: userId, region_id: regionId },
      },
      include: {
        WalletHistory: getWalletHistory
          ? {
              skip: offset,
              take: limit,
              orderBy: [{ created_at: ascOrDes }],
              include: { Operation: true, Currency: true },
            }
          : false,
      },
    });

    if (!wallet || wallet === null || Guard.isEmpty(wallet)) {
      return null;
    }
    return this.mapper.toEntity(wallet);
  }

  public async findWalletHistoryByUserIdAndFilters(
    {
      userId,
      regionId,
      orderId,
      fromDate,
      toDate,
      offset,
      limit,
      ascOrDes = "asc",
    }: {
      userId: number;
      regionId: number;
      orderId?: number;
      fromDate?: number;
      toDate?: number;
      offset?: number;
      limit?: number;
      ascOrDes?: "asc" | "desc";
    },
    tx?: Transact
  ): Promise<WalletHistoryVO[]> {
    const foundWalletHistory = await (tx || this.prisma).walletHistory.findMany(
      {
        take: limit,
        skip: offset,
        where: {
          year_month: { gte: fromDate, lte: toDate },
          Wallet: { user_id: userId, region_id: regionId },
          OrdersWalletHistory: { some: { Order: { id: orderId } } },
        },
        include: { Operation: true, Currency: true },
        orderBy: [{ created_at: ascOrDes }],
      }
    );

    const walletHistory = foundWalletHistory?.map(
      (walletHistory) =>
        new WalletHistoryVO({
          id: walletHistory?.id,
          fiatAmount: walletHistory?.fiat_amount,
          pointsAmount: walletHistory?.points_amount,
          fiatPointsRate: walletHistory?.fiat_points_rate,
          currency: new CurrencyVO(walletHistory?.Currency),
          details: walletHistory?.details,
          walletId: walletHistory?.wallet_id,
          operationId: walletHistory?.Operation?.id,
          operationSlug: walletHistory?.Operation?.slug,
          yearMonth: walletHistory?.year_month,
          createdAt: walletHistory?.created_at,
        })
    );
    return walletHistory;
  }

  public async countWalletHistoryByUserIdAndFilters(
    {
      userId,
      regionId,
      orderId,
      fromDate,
      toDate,
    }: {
      userId: number;
      regionId: number;
      orderId?: number;
      fromDate?: number;
      toDate?: number;
    },
    tx?: Transact
  ): Promise<number> {
    const newWalletHistory = await (tx || this.prisma).walletHistory.count({
      where: {
        year_month: { gte: fromDate, lte: toDate },
        Wallet: { user_id: userId, region_id: regionId },
        OrdersWalletHistory: { some: { Order: { id: orderId } } },
      },
    });

    return newWalletHistory;
  }

  public async isEnoughtMoneyOnWallet(props: {
    amount: number;
    userId: number;
    regionId: number;
  }): Promise<boolean> {
    const wallet = await this.findWalletByUserId({
      ...props,
      getWalletHistory: false,
    });

    if (wallet.getProps().amount - props.amount >= 0) return true;
    return false;
  }

  public async changeWalletAmount(
    {
      amount,
      userId,
      regionId,
      increseOrDecreaseAmount,
    }: {
      amount: number;
      userId: number;
      regionId: number;
      increseOrDecreaseAmount: "decrement" | "increment";
    },
    tx?: Transact
  ): Promise<WalletEntity> {
    const transactionFunc = async (txArg?: Transact | DB) => {
      const newWalletState = await txArg.wallets.update({
        where: {
          walletByUserIdAndRegionId: {
            user_id: userId,
            region_id: regionId,
          },
        },
        data: { amount: { [increseOrDecreaseAmount]: amount } },
      });
      return this.mapper.toEntity(newWalletState);
    };
    if (tx) {
      return transactionFunc(tx);
    } else {
      return this.prisma.$transaction(async (tx) => {
        return transactionFunc(tx);
      });
    }
  }

  public async createWalletHistory(
    {
      walletId,
      currencyId,
      pointsAmount,
      fiatAmount,
      fiatPointsRate,
      details,
      operationType,
    }: {
      walletId: number;
      currencyId: number;
      pointsAmount: number;
      fiatAmount: number;
      fiatPointsRate: number;
      details: string;
      operationType: "deposit" | "credit";
    },
    tx?: Transact
  ): Promise<WalletHistoryVO> {
    const operations = await (tx || this.prisma).walletOperationType.findMany();
    const operationId = operations.find(
      ({ slug }) => operationType === slug
    )?.id;

    const res = await (tx || this.prisma).walletHistory.create({
      data: {
        wallet_id: walletId,
        operation_id: operationId,
        currency_id: currencyId,
        points_amount: pointsAmount,
        fiat_amount: fiatAmount,
        fiat_points_rate: fiatPointsRate,
        details,
        year_month: this.yearMonth.now(),
      },
      include: { Operation: true, Currency: true },
    });

    return this.mapper.dbWalletHistoryToVo(res);
  }

  public async getPersonalPointsFiatRate(currencyId: number, tx?: Transact) {
    const res = await (tx || this.prisma).personalPointsFiatRate.findUnique({
      where: { currency_id: currencyId },
    });
    return res?.one_point_cost;
  }
}
