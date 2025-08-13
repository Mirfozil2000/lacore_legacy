import { ValuesObjectCache } from "@core/cache/values-object.cache";
import { Mapper } from "@lib/domain/mapper.base";
import { Injectable } from "@nestjs/common";
import { Steps } from "@prisma/client";
import {
  CatalogVO,
  CurrencyVO,
  RegionVO,
  StepItemsVO,
  StepsPricesVO,
} from "@core/domain/values-object";
import { StepDbRecordType } from "./step.mapper-types";
import { StepEntity, StepEntityResponse, StepItem } from "@core/domain/entity";

type StepSystemFields = "created_at" | "updated_at" | "deleted_at";

@Injectable()
export class StepMapper
  implements
    Mapper<
      StepEntity,
      Omit<Steps | StepDbRecordType, StepSystemFields>,
      unknown
    >
{
  constructor(private valuesObjectCache: ValuesObjectCache) {}

  toDatabase(entity: StepEntity) {
    const props = entity.getProps();

    return {
      id: props.id || undefined,
      code: props.code,
      bonus_price: props.bonusPrice,
      step: props.step,
    };
  }

  async toEntity(dbRecord: StepDbRecordType): Promise<StepEntity> {
    const regionsArray = await Promise.all(
      dbRecord.StepsPrices.map((itemPrice) =>
        this.valuesObjectCache.getRegion(itemPrice.region_id)
      )
    );

    const currencyArray = await Promise.all(
      dbRecord.StepsPrices.map((stepPrice) =>
        this.valuesObjectCache.getCurrency(stepPrice.currency_id)
      )
    );

    const pricesArray = dbRecord?.StepsPrices?.map(
      (price) =>
        new StepsPricesVO({
          id: price.id,
          retailPrice: price.retail_price,
          distributorPrice: price.distributor_price,
          currency: new CurrencyVO(
            currencyArray.find((curVo) => price.currency_id === curVo.id)
          ),
          region: new RegionVO(
            regionsArray.find((regVo) => price.region_id === regVo.id)
          ),
        })
    );

    const items = new StepItemsVO({
      StepsItemsGroups: dbRecord?.StepsItemsGroups,
      id: dbRecord.id,
    }).getItemsByGroups;

    return new StepEntity({
      props: {
        code: dbRecord.code,
        bonusPrice: dbRecord.bonus_price,
        step: dbRecord.step,
        items,
        prices: pricesArray,
      },
      id: dbRecord?.id,
    });
  }

  toResponse(entity: StepEntity): StepEntityResponse {
    return {
      id: entity.getProps().id,
      code: entity.getProps().code,
      bonusPrice: entity.getProps().bonusPrice,
      step: entity.getProps().step,
      items: entity.getProps()?.items,
      price: {
        retailPrice: entity.getProps().prices[0].retailPrice,
        distributorPrice: entity.getProps().prices[0].distributorPrice,
        currencySlug: entity.getProps().prices[0]?.currency?.slug,
      },
    };
  }
}
