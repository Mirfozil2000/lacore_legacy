export type StepDbRecordType = {
  id: number;
  code: string;
  bonus_price: number;
  step: number;

  StepsPrices?: {
    id: number;
    retail_price: number;
    distributor_price: number;
    currency_id: number;
    region_id: number;
  }[];

  StepsItemsGroups?: {
    id: number;
    step_id: number;
    item_id: number;
    group_id: number;
    Item?: {
      id: number;
      code: string;
      name: string;
      Catalog: { id: number; slug: string };
    };
  }[];
};
