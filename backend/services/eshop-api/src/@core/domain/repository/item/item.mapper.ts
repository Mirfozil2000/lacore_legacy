import { ValuesObjectCache } from "@core/cache/values-object.cache";
import { Mapper } from "@lib/domain/mapper.base";
import { Injectable } from "@nestjs/common";
import { Items } from "@prisma/client";
import { ItemEntity, ItemEntityResponse } from "@core/domain/entity";
import {
  CatalogVO,
  CurrencyVO,
  ItemDetailsVO,
  ItemPersonalPointsVO,
  ItemPricesVO,
  RegionVO,
  SeriesVO,
} from "@core/domain/values-object";
import { ItemDbRecordFullType } from "./item.mapper-types";

type ItemSystemFields = "created_at" | "updated_at" | "deleted_at";

@Injectable()
export class ItemMapper
  implements
    Mapper<
      ItemEntity,
      Omit<Items | ItemDbRecordFullType, ItemSystemFields>,
      unknown
    >
{
  constructor(private valuesObjectCache: ValuesObjectCache) {}

  toDatabase(entity: ItemEntity) {
    const props = entity.getProps();

    return {
      id: props.id || undefined,
      name: props.name,
      code: props.code,
      description: props.details.description,
      composition: props.details.composition,
      usage: props.details.usage,
      is_new: props.isNew,
      series_id: props.series.id,
      catalog_id: props.catalog.id,
    };
  }

  toDatabasePrices(prices: ItemPricesVO[]) {
    return prices.map((props) => ({
      currency_id: props.currency.id,
      region_id: props.region.id,
      retail_price: props.retailPrice,
      distributor_price: props.distributorPrice,
      available: props.available,
    }));
  }

  toDatabasePersonalPoints(points: ItemPersonalPointsVO[]) {
    return points.map((props) => ({
      region_id: props.region.id,
      personal_points: props.personalPoints,
    }));
  }

  async toEntity(dbRecord: ItemDbRecordFullType): Promise<ItemEntity> {
    const series = dbRecord?.series_id
      ? await this.valuesObjectCache.getSeries(dbRecord?.series_id)
      : null;
    const catalog = await this.valuesObjectCache.getCatalog(
      dbRecord.catalog_id
    );

    const regionsArray = dbRecord?.ItemsPrices?.length
      ? await Promise.all(
          dbRecord?.ItemsPrices?.map((itemPrice) =>
            this.valuesObjectCache.getRegion(itemPrice?.region_id)
          )
        )
      : [];

    const currencyArray = dbRecord?.ItemsPrices?.length
      ? await Promise.all(
          dbRecord?.ItemsPrices?.map((itemPrice) =>
            this.valuesObjectCache.getCurrency(itemPrice?.currency_id)
          )
        )
      : [];

    const pricesArray = dbRecord?.ItemsPrices?.map(
      (price) =>
        new ItemPricesVO({
          id: price.id,
          available: price.available,
          retailPrice: price.retail_price,
          distributorPrice: price.distributor_price,
          currency: new CurrencyVO(
            currencyArray.find(
              (currencyVo) => price.currency_id === currencyVo.id
            )
          ),
          region: new RegionVO(
            regionsArray.find((regionVo) => price.region_id === regionVo.id)
          ),
        })
    );

    const personalPointsArray = dbRecord?.ItemsPersonalPoints?.map(
      (persPoint) =>
        new ItemPersonalPointsVO({
          id: persPoint.id,
          personalPoints: persPoint.personal_points,
          region: new RegionVO(
            regionsArray.find((regionVo) => persPoint.region_id === regionVo.id)
          ),
        })
    );

    return new ItemEntity({
      props: {
        code: dbRecord.code,
        name: dbRecord.name,
        isNew: dbRecord.is_new,
        series: series ? new SeriesVO(series) : null,
        catalog: new CatalogVO(catalog),
        details: new ItemDetailsVO({
          id: dbRecord.id,
          description: dbRecord.description,
          composition: dbRecord.composition,
          usage: dbRecord.usage,
        }),
        prices: pricesArray?.length ? pricesArray : [],
        personalPoints: personalPointsArray?.length ? personalPointsArray : [],
      },
      id: dbRecord?.id,
    });
  }

  toResponse(entity: ItemEntity): ItemEntityResponse {
    return {
      id: entity.getProps().id,
      code: entity.getProps().code,
      name: entity.getProps().name,
      isNew: entity.getProps().isNew,
      series: entity.getProps().series?.slug,
      catalogSlug: entity.getProps().catalog.slug,
      details: entity.getProps()?.details.getAll,
      price: {
        retailPrice: entity.getProps()?.prices?.[0]?.retailPrice,
        distributorPrice: entity.getProps()?.prices?.[0]?.distributorPrice,
        currencySlug: entity.getProps()?.prices?.[0]?.currency.slug,
        personalPoints: entity.getProps()?.personalPoints?.[0]?.personalPoints,
      },
      points: entity.getProps()?.personalPoints?.[0]?.personalPoints,
    };
  }
}
