import { PrismaClient } from "@prisma/client";
import {
  catalog,
  currency,
  series,
  steps,
  ItemforSeed,
  JsonItem,
  catalogObj,
  seriesObj,
  walOperTypes,
  orderStatuses,
  regions,
  roles,
  genders,
  personalPointsFiatRates,
} from "./seedData";

import * as jsonItem from "./seedData/items.json";
import { RU_CURRENCY_ID, RU_REGION_ID } from "../src/lib/constants";

const prisma = new PrismaClient();

async function main() {
  const isDevSeed = process.env.NEXT_PUBLIC_ENVIRONMENT === "dev";

  for (const region of regions) {
    const foundReg = await prisma.region.findFirst({
      where: { id: region.id },
    });
    if (foundReg) {
      await prisma.region.update({
        where: { id: foundReg.id },
        data: region,
      });
    } else {
      await prisma.region.create({ data: region });
    }
  }

  for (const gender of genders) {
    const foundGen = await prisma.gender.findFirst({
      where: { id: gender.id },
    });
    if (foundGen) {
      await prisma.gender.update({
        where: { id: foundGen.id },
        data: gender,
      });
    } else {
      await prisma.gender.create({ data: gender });
    }
  }
  for (const role of roles) {
    const foundRole = await prisma.role.findFirst({
      where: { id: role.id },
    });
    if (foundRole) {
      await prisma.role.update({ where: { id: foundRole.id }, data: role });
    } else {
      await prisma.role.create({ data: role });
    }
  }

  for (const catalogEl of catalog) {
    const foundCatalogEl = await prisma.catalog.findFirst({
      where: { id: catalogEl.id },
    });
    if (foundCatalogEl) {
      await prisma.catalog.update({
        where: { id: foundCatalogEl.id },
        data: catalogEl,
      });
    } else {
      await prisma.catalog.create({ data: catalogEl });
    }
  }

  for (const seriesEl of series) {
    const foundSeriesEl = await prisma.series.findFirst({
      where: { id: seriesEl.id },
    });
    if (foundSeriesEl) {
      await prisma.series.update({
        where: { id: foundSeriesEl.id },
        data: seriesEl,
      });
    } else {
      await prisma.series.create({ data: seriesEl });
    }
  }

  for (const currencyEl of currency) {
    const foundCurrencyEl = await prisma.currency.findFirst({
      where: { id: currencyEl.id },
    });
    if (foundCurrencyEl) {
      await prisma.currency.update({
        where: { id: foundCurrencyEl.id },
        data: currencyEl,
      });
    } else {
      await prisma.currency.create({ data: currencyEl });
    }
  }

  for (const ppRate of personalPointsFiatRates) {
    const foundReg = await prisma.personalPointsFiatRate.findFirst({
      where: { id: ppRate.id },
    });
    if (foundReg) {
      await prisma.personalPointsFiatRate.update({
        where: { id: foundReg.id },
        data: ppRate,
      });
    } else {
      await prisma.personalPointsFiatRate.create({ data: ppRate });
    }
  }

  const items: ItemforSeed[] = JSON.parse(JSON.stringify(jsonItem)).map(
    (item: JsonItem) => {
      return {
        code: item?.code,
        name: item?.name,
        description: item?.description || "",
        composition: item?.composition || "",
        usage: item?.usage || "",
        is_new: false,
        Catalog: { connect: { id: catalogObj?.[item?.catalogSlug] } },
        Series:
          item?.seriesSlug && seriesObj?.[item?.seriesSlug]
            ? { connect: { id: seriesObj?.[item?.seriesSlug] } }
            : undefined,
        ItemsPrices: {
          region_id: RU_REGION_ID,
          currency_id: RU_CURRENCY_ID,
          distributor_price: item?.distributorPrice,
          retail_price: item?.retailPrice,
          available: true,
        },
        ItemsPersonalPoints: {
          region_id: RU_REGION_ID,
          personal_points: item?.points,
        },
        WarehouseItems: {
          region_id: RU_REGION_ID,
          quantity: isDevSeed ? 100 : 1000,
        },
      };
    }
  );

  const itemCodeIndex: Record<string, number> = {};

  for (const item of items) {
    const foundItem = await prisma.items.findUnique({
      where: { code: item.code },
      include: {
        ItemsPrices: true,
        ItemsPersonalPoints: true,
        WarehouseItems: true,
      },
    });

    if (foundItem?.id) {
      itemCodeIndex[foundItem.code] = foundItem.id;
      await prisma.items.update({
        where: { id: foundItem?.id },
        data: {
          ...item,
          ItemsPrices: {
            update: {
              where: {
                id: foundItem.ItemsPrices.find(
                  // для одной записи, в одном регионе по одной валюте
                  (points) => points.region_id === item.ItemsPrices.region_id
                ).id,
              },
              data: item.ItemsPrices,
            },
          },
          ItemsPersonalPoints: {
            update: {
              where: {
                id: foundItem.ItemsPersonalPoints.find(
                  // для одной записи, в одном регионе по одной валюте
                  (points) => points.region_id === item.ItemsPrices.region_id
                ).id,
              },
              data: item.ItemsPersonalPoints,
            },
          },
          WarehouseItems: {
            update: {
              where: {
                id: foundItem.WarehouseItems.find(
                  // для одной записи, в одном регионе по одной валюте
                  (points) => points.region_id === item.ItemsPrices.region_id
                ).id,
              },
              data: item.WarehouseItems,
            },
          },
        },
      });
    } else {
      const createdItem = await prisma.items.create({
        data: {
          ...item,
          ItemsPrices: { create: item.ItemsPrices },
          ItemsPersonalPoints: { create: item.ItemsPersonalPoints },
          WarehouseItems: {
            create: {
              region_id: item.ItemsPrices.region_id,
              quantity: 100,
            },
          },
        },
      });
      itemCodeIndex[createdItem.code] = createdItem.id;
    }
  }

  for (const step of steps) {
    const { price, items, ...otherStep } = step;
    const foundStep = await prisma.steps.findUnique({
      where: { code: otherStep.code },
      include: {
        StepsPrices: true,
      },
    });
    if (foundStep?.id) {
      await prisma.steps.update({
        where: { id: foundStep?.id },
        data: {
          ...otherStep,
          StepsPrices: {
            update: {
              where: {
                id: foundStep.StepsPrices.find(
                  // для одной записи, в одном регионе по одной валюте
                  (points) => points.region_id === price.region_id
                ).id,
              },
              data: price,
            },
          },
        },
      });
      for (const [groupId, itemCodes] of Object.entries(step.items)) {
        for (const itemCode of itemCodes) {
          if (!Number.isNaN(+itemCodeIndex[itemCode])) {
            const foundRecord = await prisma.stepsItemsGroups.findFirst({
              where: {
                step_id: foundStep?.id,
                group_id: +groupId,
                item_id: +itemCodeIndex[itemCode],
              },
            });
            if (!foundRecord?.id) {
              await prisma.stepsItemsGroups.create({
                data: {
                  step_id: foundStep?.id,
                  group_id: +groupId,
                  item_id: +itemCodeIndex[itemCode],
                },
              });
            }
          }
        }
      }
    } else {
      const records = [];
      Object.entries(items).map(([groupId, itemCodes]) => {
        itemCodes.forEach((itemCode) => {
          if (!Number.isNaN(+itemCodeIndex[itemCode])) {
            records.push({
              group_id: +groupId,
              item_id: +itemCodeIndex[itemCode],
            });
          } else {
            console.log(itemCode, itemCodeIndex[itemCode]);
          }
        });
      });
      await prisma.steps.create({
        data: {
          ...otherStep,
          StepsPrices: { create: price },
          StepsItemsGroups: { createMany: { data: records } },
        },
      });
    }
  }

  for (const walOperType of walOperTypes) {
    const foundWalOperType = await prisma.walletOperationType.findFirst({
      where: { id: walOperType.id },
    });
    if (foundWalOperType) {
      await prisma.walletOperationType.update({
        where: { id: foundWalOperType.id },
        data: walOperType,
      });
    } else {
      await prisma.walletOperationType.create({ data: walOperType });
    }
  }

  for (const orderStatuse of orderStatuses) {
    const foundOrderStatuse = await prisma.status.findFirst({
      where: { id: orderStatuse.id },
    });
    if (foundOrderStatuse) {
      await prisma.status.update({
        where: { id: foundOrderStatuse.id },
        data: orderStatuse,
      });
    } else {
      await prisma.status.create({ data: orderStatuse });
    }
  }
}

main()
  .catch(async (e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
