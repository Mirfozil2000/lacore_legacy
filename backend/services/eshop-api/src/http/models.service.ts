import { Injectable } from "@nestjs/common";
import type { Request } from "express";

import { Model, ModelResponse } from "@lib/models";
import { BASE_STATUS } from "@lib/constants";
import { ExceptionBase, InternalServerErrorException } from "@lib/exception";
import { Guard } from "@lib/guard";

import { authModelsMap, publicModels } from "./models";
import { PublicModels } from "./public-models";

import { UnknownModelException } from "./exception/models.exception";
import { checkAuth } from "./utils/check-auth";
import { getParamsFromHeader } from "./utils/get-params-from-header";
import { GetItemByCodeByQueryModel } from "./models/items/get-item-by-code.model";
import { GetMainPageItemsModel } from "./models/items/get-main-page-items.model";
import { GetSimilarItemsModel } from "./models/items/get-similar-items.model";
import { GetCatalogItemsModel } from "./models/items/get-catalog-items.model";
import { GetAllStepsModel } from "./models/steps/get-all-steps.model";
import { GetCartModel } from "./models/cart/get-cart.model";
import { FreezeCartModel } from "./models/cart/freeze-cart.model";
import { UnFreezeCartModel } from "./models/cart/unfreeze-cart.model";
import { IncreaseItemInCartModel } from "./models/cart/increase-item-in-cart.model";
import { AddStepToCartModel } from "./models/cart/add-step-in-cart.model";
import { DecreaseItemInCartModel } from "./models/cart/decrease-item-in-cart.model";
import { DeleteSelectedFromCartModel } from "./models/cart/delete-selected-from-cart.model";
import { GetCartCountAndPointsModel } from "./models/cart/get-cart-count-and-points.model";
import { GetStepByIdOrCodeModel } from "./models/steps/get-step-by-id-or-code.model";
import { CreateOrderModel } from "./models/orders/create-order.model";
import { FindOrderModel } from "./models/orders/find-order-by-id.model";
import { FindOrdersByFiltersModel } from "./models/orders/find-orders-by-filter.model";
import { CancelOrderModel } from "./models/orders/cancel-order.model";
import { ChangeOrderStatusToPaidModel } from "./models/orders/change-order-status-to-paid.model";
import { ChangeOrderStatusToInWarehouseModel } from "./models/orders/change-order-status-to-in-warehouse.model";
import { ChangeOrderStatusToSentBySdekModel } from "./models/orders/change-order-status-to-sent-by-sdek.model";
import { GetWalletModel } from "./models/wallet/get-wallet.model";
import { GetWalletHistoryModel } from "./models/wallet/get-wallet-history.models";
import { GetUsersPersonalPointsModel } from "./models/users-personal-points/get-users-personal-points.model";
import { GetUsersStepProgressModel } from "./models/steps/get-users-step-progress.model";
import { ApproveCancelTwoOrdersModel } from "./models/orders/approve-cancel-two-orders.model";

interface ExecuteModelsParams {
  models: Array<{
    model: Model<unknown, unknown>;
    params: Record<string, unknown>;
    name: string;
    isPrivate?: boolean;
  }>;
  req: Request;
}

@Injectable()
export class ModelsService {
  models: Record<string, Model<unknown, unknown>> = {};

  constructor(
    getMainPageItemsModel: GetMainPageItemsModel,
    getItemByCodeModel: GetItemByCodeByQueryModel,
    getSimilarItemsModel: GetSimilarItemsModel,
    getCatalogItemsModel: GetCatalogItemsModel,
    getAllStepsModel: GetAllStepsModel,
    getStepByIdOrCodeModel: GetStepByIdOrCodeModel,
    getCartModel: GetCartModel,
    getCartCountAndPointsModel: GetCartCountAndPointsModel,
    freezeCartModel: FreezeCartModel,
    unFreezeCartModel: UnFreezeCartModel,
    increaseItemInCartModel: IncreaseItemInCartModel,
    decreaseItemInCartModel: DecreaseItemInCartModel,
    addStepToCartModel: AddStepToCartModel,
    deleteSelectedFromCartModel: DeleteSelectedFromCartModel,
    createOrder: CreateOrderModel,
    cancelOrder: CancelOrderModel,
    approveCancelTwoOrders: ApproveCancelTwoOrdersModel,
    findOrder: FindOrderModel,
    findOrdersByFilters: FindOrdersByFiltersModel,
    changeOrderStatusToPaid: ChangeOrderStatusToPaidModel,
    changeOrderStatusToInWarehouse: ChangeOrderStatusToInWarehouseModel,
    changeOrderStatusToSentBySdek: ChangeOrderStatusToSentBySdekModel,
    getWallet: GetWalletModel,
    getWalletHistpry: GetWalletHistoryModel,
    getUsersPersonalPointsModel: GetUsersPersonalPointsModel,
    getUsersStepProgressModel: GetUsersStepProgressModel
  ) {
    this.models[PublicModels.GetItemByCodeByQuery] = getItemByCodeModel;
    this.models[PublicModels.GetMainPageItems] = getMainPageItemsModel;
    this.models[PublicModels.GetSimilarItems] = getSimilarItemsModel;
    this.models[PublicModels.GetCatalogItems] = getCatalogItemsModel;
    this.models[PublicModels.GetAllSteps] = getAllStepsModel;
    this.models[PublicModels.GetStepByIdOrCode] = getStepByIdOrCodeModel;
    this.models[PublicModels.GetCart] = getCartModel;
    this.models[PublicModels.GetCartCountAndPoints] =
      getCartCountAndPointsModel;
    this.models[PublicModels.FreezeCart] = freezeCartModel;
    this.models[PublicModels.UnFreezeCart] = unFreezeCartModel;
    this.models[PublicModels.IncreaseItemInCart] = increaseItemInCartModel;
    this.models[PublicModels.DecreaseItemInCart] = decreaseItemInCartModel;
    this.models[PublicModels.AddStepToCart] = addStepToCartModel;
    this.models[PublicModels.DeleteSelectedFromCart] =
      deleteSelectedFromCartModel;
    this.models[PublicModels.CreateOrder] = createOrder;
    this.models[PublicModels.CancelOrder] = cancelOrder;
    this.models[PublicModels.ApproveCancelTwoOrders] = approveCancelTwoOrders;
    this.models[PublicModels.FindOrderById] = findOrder;
    this.models[PublicModels.FindOrdersByFilters] = findOrdersByFilters;
    this.models[PublicModels.ChangeOrderStatusToPaid] = changeOrderStatusToPaid;
    this.models[PublicModels.ChangeOrderStatusToInWarehouse] =
      changeOrderStatusToInWarehouse;
    this.models[PublicModels.ChangeOrderStatusToSentBySdek] =
      changeOrderStatusToSentBySdek;
    this.models[PublicModels.GetWallet] = getWallet;
    this.models[PublicModels.GetWalletHistory] = getWalletHistpry;
    this.models[PublicModels.GetUsersPersonalPoints] =
      getUsersPersonalPointsModel;
    this.models[PublicModels.GetUsersStepProgress] = getUsersStepProgressModel;
  }

  prepareModelsFromRequest(
    models: string[],
    params: Record<string, Record<string, unknown>>
  ): ExecuteModelsParams["models"] {
    const preparedModels: {
      name: string;
      model: Model<unknown, unknown>;
      params: Record<string, unknown>;
      isPrivate: boolean;
    }[] = [];

    if (!models || models.length === 0)
      throw new UnknownModelException({
        message: "no_models_provided",
      });

    for (const model of models) {
      const paramsForModel =
        Guard.isEmpty(params[model]) || !params[model] ? {} : params[model];

      if (publicModels[model] && this.models[model]) {
        preparedModels.push({
          name: model,
          model: this.models[model],
          params: typeof paramsForModel === "object" ? paramsForModel : {},
          isPrivate: authModelsMap[model] ? true : false,
        });
      } else {
        throw new UnknownModelException({
          message: `unkwnown_model_${model}`,
        });
      }
    }

    return preparedModels;
  }

  async executeModels({ models, req }: ExecuteModelsParams) {
    const responses: Record<string, ModelResponse> = {};
    const paramsFromHeader = getParamsFromHeader(req);

    for (const { model, params, name, isPrivate } of models) {
      try {
        if (isPrivate) {
          checkAuth(paramsFromHeader);
        }

        // Запускаем валидацию параметров модели
        model.validate(params ?? {});

        // запускаем модель
        const response = await model.action(params ?? {}, {
          ...paramsFromHeader,
        });

        // кладем результат в массив ответов
        responses[name] = {
          state: BASE_STATUS.SUCCESS,
          data: response,
        };
      } catch (err) {
        if (err instanceof ExceptionBase) {
          responses[name] = err.toBaseHttpErrorResponse();
        } else {
          responses[name] = new InternalServerErrorException({
            message: "internal_server_error",
          }).toBaseHttpErrorResponse();
        }
      }
    }

    return responses;
  }
}
