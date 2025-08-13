import { ModelList } from "@lib/models";
import { PublicModels } from "../public-models";

import { GetMainPageItemsModel } from "./items/get-main-page-items.model";
import { GetItemByCodeByQueryModel } from "./items/get-item-by-code.model";
import { GetSimilarItemsModel } from "./items/get-similar-items.model";
import { GetCatalogItemsModel } from "./items/get-catalog-items.model";
import { GetStepByIdOrCodeModel } from "./steps/get-step-by-id-or-code.model";
import { GetAllStepsModel } from "./steps/get-all-steps.model";

import { GetCartModel } from "./cart/get-cart.model";
import { FreezeCartModel } from "./cart/freeze-cart.model";
import { UnFreezeCartModel } from "./cart/unfreeze-cart.model";
import { IncreaseItemInCartModel } from "./cart/increase-item-in-cart.model";
import { DecreaseItemInCartModel } from "./cart/decrease-item-in-cart.model";
import { AddStepToCartModel } from "./cart/add-step-in-cart.model";
import { DeleteSelectedFromCartModel } from "./cart/delete-selected-from-cart.model";
import { GetCartCountAndPointsModel } from "./cart/get-cart-count-and-points.model";

import { CreateOrderModel } from "./orders/create-order.model";
import { FindOrderModel } from "./orders/find-order-by-id.model";
import { FindOrdersByFiltersModel } from "./orders/find-orders-by-filter.model";
import { CancelOrderModel } from "./orders/cancel-order.model";
import { ChangeOrderStatusToPaidModel } from "./orders/change-order-status-to-paid.model";
import { ChangeOrderStatusToInWarehouseModel } from "./orders/change-order-status-to-in-warehouse.model";
import { ChangeOrderStatusToSentBySdekModel } from "./orders/change-order-status-to-sent-by-sdek.model";
import { GetWalletModel } from "./wallet/get-wallet.model";
import { GetWalletHistoryModel } from "./wallet/get-wallet-history.models";
import { GetUsersPersonalPointsModel } from "./users-personal-points/get-users-personal-points.model";
import { GetUsersStepProgressModel } from "./steps/get-users-step-progress.model";
import { ApproveCancelTwoOrdersModel } from "./orders/approve-cancel-two-orders.model";

const publicModels: ModelList = {
  [PublicModels.GetMainPageItems]: GetMainPageItemsModel,
  [PublicModels.GetItemByCodeByQuery]: GetItemByCodeByQueryModel,
  [PublicModels.GetSimilarItems]: GetSimilarItemsModel,
  [PublicModels.GetCatalogItems]: GetCatalogItemsModel,
  [PublicModels.GetAllSteps]: GetAllStepsModel,
  [PublicModels.GetStepByIdOrCode]: GetStepByIdOrCodeModel,
  [PublicModels.GetCart]: GetCartModel,
  [PublicModels.GetCartCountAndPoints]: GetCartCountAndPointsModel,
  [PublicModels.FreezeCart]: FreezeCartModel,
  [PublicModels.UnFreezeCart]: UnFreezeCartModel,
  [PublicModels.IncreaseItemInCart]: IncreaseItemInCartModel,
  [PublicModels.DecreaseItemInCart]: DecreaseItemInCartModel,
  [PublicModels.AddStepToCart]: AddStepToCartModel,
  [PublicModels.DeleteSelectedFromCart]: DeleteSelectedFromCartModel,
  [PublicModels.CreateOrder]: CreateOrderModel,
  [PublicModels.CancelOrder]: CancelOrderModel,
  [PublicModels.ApproveCancelTwoOrders]: ApproveCancelTwoOrdersModel,
  [PublicModels.FindOrderById]: FindOrderModel,
  [PublicModels.FindOrdersByFilters]: FindOrdersByFiltersModel,
  [PublicModels.ChangeOrderStatusToPaid]: ChangeOrderStatusToPaidModel,
  [PublicModels.ChangeOrderStatusToInWarehouse]:
    ChangeOrderStatusToInWarehouseModel,
  [PublicModels.ChangeOrderStatusToSentBySdek]:
    ChangeOrderStatusToSentBySdekModel,
  [PublicModels.GetWallet]: GetWalletModel,
  [PublicModels.GetWalletHistory]: GetWalletHistoryModel,
  [PublicModels.GetUsersPersonalPoints]: GetUsersPersonalPointsModel,
  [PublicModels.GetUsersStepProgress]: GetUsersStepProgressModel,
};

// Пример моделек, которые требуют авторизацию
export const authModelsMap: Record<string, boolean> = {
  [PublicModels.GetCart]: true,
  [PublicModels.GetCartCountAndPoints]: true,
  [PublicModels.FreezeCart]: true,
  [PublicModels.UnFreezeCart]: true,
  [PublicModels.IncreaseItemInCart]: true,
  [PublicModels.DecreaseItemInCart]: true,
  [PublicModels.AddStepToCart]: true,
  [PublicModels.DeleteSelectedFromCart]: true,
  [PublicModels.CreateOrder]: true,
  [PublicModels.CancelOrder]: true,
  [PublicModels.ApproveCancelTwoOrders]: true,
  [PublicModels.ChangeOrderStatusToPaid]: true,
  [PublicModels.ChangeOrderStatusToInWarehouse]: true,
  [PublicModels.ChangeOrderStatusToSentBySdek]: true,
  [PublicModels.FindOrderById]: true,
  [PublicModels.FindOrdersByFilters]: true,
  [PublicModels.GetWallet]: true,
  [PublicModels.GetWalletHistory]: true,
  [PublicModels.GetUsersPersonalPoints]: true,
  [PublicModels.GetUsersStepProgress]: true,
};

export const eshopModels = [
  GetMainPageItemsModel,
  GetItemByCodeByQueryModel,
  GetSimilarItemsModel,
  GetCatalogItemsModel,
  GetAllStepsModel,
  GetStepByIdOrCodeModel,
  GetCartModel,
  GetCartCountAndPointsModel,
  FreezeCartModel,
  UnFreezeCartModel,
  IncreaseItemInCartModel,
  DecreaseItemInCartModel,
  AddStepToCartModel,
  DeleteSelectedFromCartModel,
  CreateOrderModel,
  CancelOrderModel,
  ApproveCancelTwoOrdersModel,
  FindOrderModel,
  FindOrdersByFiltersModel,
  ChangeOrderStatusToPaidModel,
  ChangeOrderStatusToInWarehouseModel,
  ChangeOrderStatusToSentBySdekModel,
  GetWalletModel,
  GetWalletHistoryModel,
  GetUsersPersonalPointsModel,
  GetUsersStepProgressModel,
];

export { publicModels };
