import { Mapper } from "@lib/domain/mapper.base";
import { Injectable } from "@nestjs/common";
import { Cart } from "@prisma/client";
import {
  CartEntity,
  CartResponse,
  ItemEntity,
  StepEntity,
} from "@core/domain/entity";
import { CartDbRecordType } from "./cart.mapper-types";
import { ValuesObjectCache } from "@core/cache/values-object.cache";
import {
  RegionVO,
  CurrencyVO,
  StepsPricesVO,
} from "@core/domain/values-object";
import { ItemMapper } from "../item/item.mapper";

type CartSystemFields = "created_at" | "updated_at" | "deleted_at";
const multiply = (x: number, y: number) => Math.imul(x * 100, y * 100) / 10000;

@Injectable()
export class CartMapper
  implements Mapper<CartEntity, Omit<Cart, CartSystemFields>, unknown>
{
  constructor(
    private valuesObjectCache: ValuesObjectCache,
    private itemMapper: ItemMapper
  ) {}

  toDatabase(entity: CartEntity) {
    const props = entity.getProps();

    return {
      id: props.id || undefined,
      is_frozen: props.isFrozen,
      region_id: props.region.id,
      user_id: props.userId,
    };
  }

  async toEntity(dbRecord: CartDbRecordType): Promise<CartEntity> {
    const quantityMap: Record<string, { item: ItemEntity; quantity: number }> =
      {};

    for (let i = 0; i < dbRecord?.CartItems?.length; i++) {
      const { item_id, Item } = dbRecord?.CartItems[i];
      quantityMap[item_id] = {
        item: await this.itemMapper.toEntity(Item),
        quantity: (quantityMap?.[item_id]?.quantity || 0) + 1,
      };
    }

    const cartItems = Object.values(quantityMap);

    const region = new RegionVO(
      await this.valuesObjectCache.getRegion(dbRecord.region_id)
    );

    // new CurrencyVO({ id: pricesObj.currency_id }),
    const currencyId =
      dbRecord?.CartItems?.[0]?.Item.ItemsPrices?.[0].currency_id ||
      dbRecord?.CartStep?.[0]?.Step.StepsPrices?.[0]?.currency_id;
    const currency = new CurrencyVO(
      await this.valuesObjectCache.getCurrency(currencyId)
    );
    const cartStepEntity = dbRecord?.CartStep?.length
      ? new StepEntity({
          id: dbRecord?.CartStep[0].Step?.id,
          props: {
            code: dbRecord?.CartStep[0].Step.code,
            step: dbRecord?.CartStep[0].Step.step,
            bonusPrice: dbRecord?.CartStep[0].Step.bonus_price,
            items:
              dbRecord?.CartStep[0]?.CartStepItemsByGroups?.map((item) => ({
                itemGroupId: String(item.group_id),
                items: item?.Item?.code
                  ? [
                      {
                        itemId: item.Item.id,
                        name: item.Item.name,
                        code: item.Item.code,
                        catalogSlug: item.Item.Catalog.slug,
                      },
                    ]
                  : [],
              })) || undefined,
            prices: dbRecord?.CartStep[0].Step?.StepsPrices
              ? dbRecord?.CartStep[0].Step.StepsPrices.map(
                  (pricesObj) =>
                    new StepsPricesVO({
                      id: pricesObj.id,
                      retailPrice: pricesObj.retail_price,
                      distributorPrice: pricesObj.distributor_price,
                      currency,
                      region: new RegionVO({ id: pricesObj.region_id }),
                    })
                )
              : undefined,
          },
        })
      : undefined;

    return new CartEntity({
      props: {
        userId: dbRecord.user_id,
        isFrozen: dbRecord.is_frozen,
        region,
        cartItems,
        cartStep: cartStepEntity,
      },
      id: dbRecord?.id,
    });
  }

  toResponse(entity: CartEntity): CartResponse {
    const props = entity.getProps();

    let cartCount = props?.cartStep ? 1 : 0;
    let cartPoints = 0;

    props?.cartItems?.forEach(({ quantity, item }) => {
      cartCount += quantity;
      cartPoints +=
        multiply(
          +item?.getProps()?.personalPoints[0]?.personalPoints,
          quantity
        ) || 0;
    }, {});

    return {
      id: props.id,
      isFrozen: props.isFrozen,
      cartCount,
      cartPoints,
      items: props?.cartItems
        ? props?.cartItems?.map(({ item, quantity }) => ({
            ...this.itemMapper.toResponse(item),
            quantity,
          }))
        : undefined,
      step: props?.cartStep
        ? {
            id: props.cartStep.getProps().id,
            code: props.cartStep.getProps().code,
            bonusPrice: props.cartStep.getProps().bonusPrice,
            step: props.cartStep.getProps().step,
            items: props.cartStep
              .getProps()
              ?.items.map(({ itemGroupId, items }) => ({
                itemGroupId,
                item: items?.[0],
              })),
            price: {
              retailPrice: props.cartStep.getProps().prices?.[0].retailPrice,
              distributorPrice:
                props.cartStep.getProps().prices?.[0].distributorPrice,
              currencySlug:
                props.cartStep.getProps().prices?.[0]?.currency?.slug,
            },
          }
        : undefined,
    };
  }
}
