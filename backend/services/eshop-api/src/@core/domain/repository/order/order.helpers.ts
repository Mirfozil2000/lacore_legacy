import { RU_CURRENCY_ID, RU_REGION_ID } from "@lib/constants";

type GetOrderSelectObjectProps = {
  isFullOrder?: boolean;
};

type GetOrderSelectObjectResponse = {
  id: true;
  user_id: true;
  region_id: true;
  currency_id: true;
  delivery_type_slug: true;
  delivery_price: true;
  delivery_adress: true;
  recepient_surname: true;
  recepient_middlename: true;
  recepient_name: true;
  recepient_phonenumber: true;
  total_amount: true;
  created_at: true;
  year_month: true;
  transaction_id: true;
  OrderItems: false | { include: { Item: { include: { Catalog: true } } } };
  OrderStep:
    | true
    | {
        include: {
          Step: true;
          OrderStepItemsByGroups: {
            include: { Item: { include: { Catalog: true } } };
          };
        };
      };
  OrderStatuses: {
    orderBy: [{ created_at: "desc" }];
    include: {
      Status: true;
    };
  };
  OrdersWalletHistory:
    | boolean
    | {
        include: {
          WalletHistory: { include: { Operation: true; Currency: true } };
        };
      };
};

export const getOrderSelectObject: (
  props: GetOrderSelectObjectProps
) => GetOrderSelectObjectResponse = ({ isFullOrder = false }) => ({
  id: true,
  user_id: true,
  currency_id: true,
  region_id: true,
  delivery_type_slug: true,
  delivery_price: true,
  delivery_adress: true,
  recepient_surname: true,
  recepient_middlename: true,
  recepient_name: true,
  recepient_phonenumber: true,
  total_amount: true,
  created_at: true,
  year_month: true,
  transaction_id: true,
  OrderItems: isFullOrder
    ? { include: { Item: { include: { Catalog: true } } } }
    : false,
  OrderStep: isFullOrder
    ? {
        include: {
          Step: true,
          OrderStepItemsByGroups: {
            include: { Item: { include: { Catalog: true } } },
          },
        },
      }
    : true,
  OrderStatuses: {
    orderBy: [{ created_at: "desc" }],
    include: { Status: true },
  },
  OrdersWalletHistory: isFullOrder
    ? {
        include: {
          WalletHistory: { include: { Operation: true, Currency: true } },
        },
      }
    : false,
});

export function getCurrencyIdByRegionId(regionId: number) {
  if (regionId === RU_REGION_ID) return RU_CURRENCY_ID;
  return RU_CURRENCY_ID;
}
