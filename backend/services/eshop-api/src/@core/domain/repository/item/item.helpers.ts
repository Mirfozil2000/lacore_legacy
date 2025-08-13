type GetItemSelectObjectProps = {
  regionId: number;
  isFullObject: boolean;
};

type GetItemSelectObjectResponse = {
  id: true,
  code: true,
  name: true,
  is_new: true,
  catalog_id: true,
  description: boolean,
  composition: boolean,
  usage: boolean,
  ItemsPrices: {
    where: {
      region_id: number,
      available: true,
    },
    select: {
      id: true,
      retail_price: true,
      distributor_price: true,
      available: true,
      currency_id: true,
      region_id: true,
    },
  },
  ItemsPersonalPoints: {
    where: {
      region_id: number,
    },
    select: {
      id: true,
      personal_points: true,
      region_id: true,
    },
  },
}

export const getItemSelectObject: (
  props: GetItemSelectObjectProps
) => GetItemSelectObjectResponse = ({ regionId, isFullObject = true }) => ({
  id: true,
  code: true,
  name: true,
  is_new: true,
  catalog_id: true,
  description: isFullObject,
  composition: isFullObject,
  usage: isFullObject,
  ItemsPrices: {
    where: {
      region_id: regionId,
      available: true,
    },
    select: {
      id: true,
      retail_price: true,
      distributor_price: true,
      available: true,
      currency_id: true,
      region_id: true,
    },
  },
  ItemsPersonalPoints: {
    where: {
      region_id: regionId,
    },
    select: {
      id: true,
      personal_points: true,
      region_id: true,
    },
  },
});
