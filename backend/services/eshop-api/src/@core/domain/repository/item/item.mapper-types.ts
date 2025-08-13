export type ItemDbRecordFullType = {
  id: number;
  code: string;
  name: string;
  is_new: boolean;
  description?: string;
  composition?: string;
  usage?: string;
  series_id?: number;
  catalog_id: number;
  Catalog?: { id: number; slug: string };
  ItemsPrices?: {
    id: number;
    retail_price: number;
    distributor_price: number;
    currency_id: number;
    region_id: number;
    available: boolean;
  }[];

  ItemsPersonalPoints?: {
    id: number;
    personal_points: number;
    region_id: number;
  }[];
};
