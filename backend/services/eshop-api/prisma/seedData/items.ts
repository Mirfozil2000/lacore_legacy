export type JsonItem = {
  code: string;
  name: string;
  volume: string;
  points: number;
  distributorPrice: number;
  retailPrice: number;
  description: string;
  usage: string;
  composition: string;
  catalogSlug: string;
  seriesSlug?: string;
  currencySlug: string;
};

export type ItemforSeed = {
  code: string;
  name: string;
  description: string;
  composition: string;
  usage: string;
  is_new: boolean;
  Catalog: { connect: { id: number } };
  Series?: { connect: { id: number } };
  ItemsPrices: {
    region_id: number;
    currency_id: number;
    distributor_price: number;
    retail_price: number;
    available: boolean;
  };
  ItemsPersonalPoints: {
    region_id: number;
    personal_points: number;
  };
  WarehouseItems: {
    region_id: number;
    quantity: number;
  };
};
