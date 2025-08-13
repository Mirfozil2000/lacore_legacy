import { Mapper } from "@lib/domain/mapper.base";
import { Injectable } from "@nestjs/common";
import { Orders } from "@prisma/client";
import { OrderEntity, OrderResponse } from "@core/domain/entity";
import { OrderDbRecordFullType } from "./order.mapper-types";
import {
  CatalogVO,
  CurrencyVO,
  OrderItemVO,
  OrderStepVO,
  RegionVO,
  WalletHistoryVO,
} from "@core/domain/values-object";
import { ValuesObjectCache } from "@core/cache/values-object.cache";
import { OrderStatusVO } from "@core/domain/values-object/order-status/order-status.vo";

type OrderSystemFields = "created_at" | "updated_at" | "deleted_at";
@Injectable()
export class OrderMapper
  implements
    Mapper<
      OrderEntity,
      Omit<Orders | OrderDbRecordFullType, OrderSystemFields>,
      unknown
    >
{
  constructor(private valuesObjectCache: ValuesObjectCache) {}

  toDatabase(entity: OrderEntity) {
    const props = entity.getProps();

    return {
      id: props.id || undefined,
      user_id: props.userId,
      region_id: props.region.id,
      currency_id: props.currency.id,
      delivery_type_slug: props.deliveryTypeSlug,
      delivery_price: props.deliveryPrice,
      delivery_adress: props.deliveryAdress,
      recepient_surname: props.recepientSurname,
      recepient_middlename: props.recepientMiddlename,
      recepient_name: props.recepientName,
      recepient_phonenumber: props.recepientPhonenumber,
      total_amount: props.totalAmount,
      year_month: props.yearMonth,
      orderStatusId: props.orderStatusId,
      orderItems: props?.orderItems?.length
        ? props?.orderItems.map((item) => ({
            quantity: item.getAll.quantity,
            item_id: item.getAll.itemId,
            distributor_price: item.getAll.distributorPrice,
            retail_price: item.getAll.retailPrice,
            currency_id: item.getAll.currencyId,
            bonus: item.getAll.bonus,
          }))
        : undefined,
      orderStep: props?.orderStep?.getAll?.id
        ? [
            {
              step_id: props.orderStep.getAll.id,
              distributor_price: props.orderStep.getAll.distributorPrice,
              retail_price: props.orderStep.getAll.retailPrice,
              currency_id: props.orderStep.getAll.currencyId,
              itemsByGroup: props.orderStep.getAll.itemsByGroup,
            },
          ]
        : undefined,
      orderStatus: {
        status_id: props.orderStatusHistory[0].getAll.statusId,
      },
    };
  }

  async toEntity(dbRecord: OrderDbRecordFullType): Promise<OrderEntity> {
    const region = new RegionVO(
      await this.valuesObjectCache.getRegion(dbRecord.region_id)
    );
    const currency = new CurrencyVO(
      await this.valuesObjectCache.getCurrency(dbRecord.currency_id)
    );

    const catalogSlugs = dbRecord?.OrderItems?.length
      ? await Promise.all(
          dbRecord?.OrderItems?.map((item) =>
            this.valuesObjectCache.getCatalog(item?.Item?.catalog_id)
          )
        )
      : [];

    const orderItems = dbRecord?.OrderItems?.length
      ? dbRecord?.OrderItems?.map(
          (item) =>
            new OrderItemVO({
              id: item?.id,
              quantity: item?.quantity,
              item_id: item?.item_id,
              name: item?.Item?.name,
              code: item?.Item?.code,
              catalogSlug: new CatalogVO(
                catalogSlugs.find(
                  (catalogVo) => item?.Item.catalog_id === catalogVo.id
                )
              ).slug,
              currency_slug: currency.slug,
              currency_id: item?.currency_id,
              bonus: item?.bonus,
              distributor_price: item?.distributor_price,
              retail_price: item?.retail_price,
            })
        )
      : [];

    const itemsByGroup: {
      group_id?: number;
      item_id: number;
      item?: {
        id: number;
        code: string;
        name: string;
        catalogSlug: string;
      };
    }[] = [];

    if (dbRecord?.OrderStep?.length) {
      const itemsByGroups = dbRecord?.OrderStep?.[0]?.OrderStepItemsByGroups;
      for (let i = 0; i < itemsByGroups?.length; i++) {
        itemsByGroup.push({
          group_id: itemsByGroups?.[i]?.group_id,
          item_id: itemsByGroups?.[i]?.item_id,
          item: {
            id: itemsByGroups[i]?.Item?.id,
            code: itemsByGroups[i]?.Item?.code,
            name: itemsByGroups[i]?.Item?.name,
            catalogSlug: itemsByGroups[i]?.Item?.Catalog?.slug,
          },
        });
      }
    }

    const orderStep = dbRecord?.OrderStep?.[0]
      ? new OrderStepVO({
          ...dbRecord?.OrderStep?.[0],
          code: dbRecord?.OrderStep?.[0].Step?.code,
          step: dbRecord?.OrderStep?.[0].Step?.step,
          itemsByGroup,
        })
      : undefined;

    const orderStatusHistory = dbRecord?.OrderStatuses?.map(
      (orderStatus) =>
        new OrderStatusVO({
          id: undefined,
          orderId: orderStatus?.order_id,
          statusId: orderStatus?.status_id,
          statusSlug: orderStatus?.Status.slug,
          createdAt: orderStatus?.created_at,
        })
    );
    const orderWalletHistory = dbRecord?.OrdersWalletHistory?.length
      ? dbRecord?.OrdersWalletHistory?.map(
          (ordersWalletHistory) =>
            new WalletHistoryVO({
              id: ordersWalletHistory?.id,
              fiatAmount: ordersWalletHistory?.WalletHistory.fiat_amount,
              pointsAmount: ordersWalletHistory?.WalletHistory.points_amount,
              fiatPointsRate:
                ordersWalletHistory?.WalletHistory.fiat_points_rate,
              currency: new CurrencyVO(
                ordersWalletHistory?.WalletHistory?.Currency
              ),
              details: ordersWalletHistory?.WalletHistory.details,
              walletId: ordersWalletHistory?.WalletHistory.wallet_id,
              operationId: ordersWalletHistory?.WalletHistory.Operation?.id,
              operationSlug: ordersWalletHistory?.WalletHistory.Operation?.slug,
              yearMonth: ordersWalletHistory?.WalletHistory?.year_month,
              createdAt: ordersWalletHistory?.WalletHistory?.created_at,
            })
        )
      : [];

    return new OrderEntity({
      props: {
        userId: dbRecord?.user_id,
        region,
        currency,
        deliveryTypeSlug: dbRecord?.delivery_type_slug,
        deliveryPrice: dbRecord?.delivery_price,
        deliveryAdress: dbRecord?.delivery_adress,
        recepientSurname: dbRecord?.recepient_surname,
        recepientMiddlename: dbRecord?.recepient_middlename,
        recepientName: dbRecord?.recepient_name,
        recepientPhonenumber: dbRecord?.recepient_phonenumber,
        totalAmount: dbRecord?.total_amount,
        yearMonth: dbRecord?.year_month,
        orderItems,
        orderStep,
        orderStatusId: orderStatusHistory?.[0]?.getAll?.statusId,
        orderStatusSlug: orderStatusHistory?.[0]?.getAll?.statusSlug,
        orderStatusHistory,
        orderWalletHistory,
        createdAt: dbRecord.created_at,
        transactionId: dbRecord?.transaction_id,
      },
      id: dbRecord?.id,
    });
  }

  toResponse(entity: OrderEntity): OrderResponse {
    const props = entity.getProps();

    const orderItems = props?.orderItems?.map((vo) => ({
      currencySlug: props.currency.slug,
      quantity: vo.getAll.quantity,
      itemId: vo.getAll.itemId,
      distributorPrice: vo.getAll.distributorPrice,
      retailPrice: vo.getAll.retailPrice,
      bonus: vo.getAll.bonus,
      code: vo.getAll.code,
      name: vo.getAll.name,
      catalogSlug: vo.getAll.catalogSlug,
    }));

    const orderStep = props?.orderStep
      ? {
          orderId: props?.orderStep?.getAll.orderId,
          id: props?.orderStep?.getAll.id,
          step: props?.orderStep?.getAll.step,
          code: props?.orderStep?.getAll.code,
          currencySlug: props.currency.slug,
          distributorPrice: props?.orderStep?.getAll.distributorPrice,
          retailPrice: props?.orderStep?.getAll.retailPrice,
          items: props?.orderStep?.getAll.itemsByGroup.map((itemGroup) => ({
            itemGroupId: String(itemGroup.groupId),
            item: itemGroup.item,
          })),
        }
      : undefined;

    return {
      id: props?.id,
      userId: props?.userId,
      transactionId: props?.transactionId,
      currencySlug: props.currency.slug,
      deliveryTypeSlug: props?.deliveryTypeSlug,
      deliveryPrice: props?.deliveryPrice,
      deliveryAdress: props?.deliveryAdress,
      recepientSurname: props?.recepientSurname,
      recepientMiddlename: props?.recepientMiddlename,
      recepientName: props?.recepientName,
      recepientPhonenumber: props?.recepientPhonenumber,
      totalAmount: props?.totalAmount,
      orderItems,
      orderStep: orderStep,
      statusId: props?.orderStatusId,
      statusSlug: props?.orderStatusSlug,
      statusHistory: props?.orderStatusHistory.map((vo) => vo.getAll),
      orderWalletHistory: props?.orderWalletHistory?.map(
        (history) => history.getAll
      ),
      createdAt: props.createdAt,
    };
  }
}
