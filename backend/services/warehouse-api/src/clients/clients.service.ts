import { Injectable } from '@nestjs/common';
import { users_states_histories } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

function yearMonthNow() {
  return `${new Date().getFullYear()}${
    new Date().getMonth() + 1 < 10
      ? `0${new Date().getMonth() + 1}`
      : new Date().getMonth() + 1 < 10
  }`;
}

@Injectable()
export class ClientsService {
  constructor(private readonly prisma: PrismaService) {}

  async findClientsByShopId(shopId: number, date?: string) {
    const userDistributes = await this.prisma.users_distributors.findMany({
      where: { warehouses_id: shopId },
    });

    const users = await this.prisma.users.findMany({
      where: {
        id: {
          in: userDistributes.map((userDistribute) => userDistribute.users_id),
        },
      },
    });
    const yearMonth = date ? date : yearMonthNow();
    const stateHistory = await this.prisma.users_states_histories.findMany({
      where: {
        AND: [
          { users_id: { in: users.map((user) => user.id) } },
          {
            year_month: Number(yearMonth),
          },
        ],
      },
    });

    const mapState = new Map<number, users_states_histories>();
    stateHistory.forEach((state) => {
      mapState.set(state.users_id, state);
    });

    if (!stateHistory || !stateHistory.length) {
      return users.map((user) => ({
        id: user.id,
        id_shop: shopId,
        fio: user.full_name,
        status: user.is_active,
        bonus: 0,
        year_month: yearMonth,
      }));
    }

    return users.map((user) => {
      const state = mapState.get(user.id);

      return {
        id: user.id,
        id_shop: shopId,
        fio: user.full_name,
        status: user.is_active,
        bonus: state
          ? parseInt(
              String(
                (state.personal_bonus +
                  state.step_bonus +
                  state.level_bonus +
                  state.director_bonus) *
                  4000,
              ),
            )
          : 0,
        year_month: yearMonth,
      };
    });
  }

  async findClientsByClientId(clientId: number, date?: string) {
    const user = await this.prisma.users.findFirst({
      where: {
        id: clientId,
      },
    });

    if (!user || !user.id) {
      return {
        error: 'Invalid client id',
      };
    }

    console.log(clientId, user);

    const userDistributer = await this.prisma.users_distributors.findFirst({
      where: { users_id: clientId },
    });

    const yearMonth = date ? date : yearMonthNow();
    const state = await this.prisma.users_states_histories.findFirst({
      where: {
        AND: [
          { users_id: clientId },
          {
            year_month: Number(yearMonth),
          },
        ],
      },
    });

    if (!state) {
      return {
        id: user.id,
        id_shop: userDistributer.warehouses_id,
        fio: user.full_name,
        status: user.is_active,
        bonus: 0,
        year_month: yearMonth,
      };
    }

    return {
      id: state.users_id,
      id_shop: userDistributer.warehouses_id,
      fio: user.full_name,
      status: user.is_active,
      bonus: parseInt(
        String(
          (state.personal_bonus +
            state.step_bonus +
            state.level_bonus +
            state.director_bonus) *
            4000,
        ),
      ),
      year_month: yearMonth,
    };
  }
}
