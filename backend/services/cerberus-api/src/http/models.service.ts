import { Injectable } from '@nestjs/common';
import type { Request } from 'express';

import { Model, ModelResponse } from '@lib/models';
import { BASE_STATUS } from '@lib/constants';
import { ExceptionBase, InternalServerErrorException } from '@lib/exception';
import { Guard } from '@lib/guard';

import { publicModels, authModelsMap } from './models';
import { PublicModels } from './public-models';

import { UnknownModelException } from './exception/models.exception';

// Registration
import { CheckEmailUniqueModel } from './models/registration/check-email-unique.model';
import { CheckPhonenumberUniqueModel } from './models/registration/check-phonenumber-unique.model';
import { RegisterNewUserModel } from './models/registration/register-new-user.model';
import { GetSponsorByIdModel } from './models/registration/get-sponsor-by-id.model';
import { getParamsFromHeader } from './utils/get-params-from-header';

// Authorization
import { GetTokensByFormModel } from './models/authorization/get-tokens-by-form';
import { GetCkeyTokenModel } from './models/authorization/get-ckey-token';
import { GetTokensByCkeyModel } from './models/authorization/get-tokens-by-ckey';
import { GetTokensByRefreshTokenModel } from './models/authorization/get-tokens-by-refresh-token';
import { checkAuth } from './utils/check-auth';
import { VerifyRecaptchaModel } from './models/recaptcha/verify-recaptcha';
import { GetUserByAccessTokenModel } from './models/user/get-user-by-at';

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
    checkEmailUniqueModel: CheckEmailUniqueModel,
    checkPhonenumberUniqueModel: CheckPhonenumberUniqueModel,
    registerNewsUserModel: RegisterNewUserModel,
    getSponserByIdModel: GetSponsorByIdModel,
    getTokensByForm: GetTokensByFormModel,
    getTokensByCkey: GetTokensByCkeyModel,
    getCkeyToken: GetCkeyTokenModel,
    getTokenByRefreshToken: GetTokensByRefreshTokenModel,
    verifyRecaptcha: VerifyRecaptchaModel,
    getUserByAccessToken: GetUserByAccessTokenModel,
  ) {
    this.models[PublicModels.CheckEmailUniqueModel] = checkEmailUniqueModel;
    this.models[PublicModels.CheckPhonenumberUniqueModel] =
      checkPhonenumberUniqueModel;
    this.models[PublicModels.RegisterNewUserModel] = registerNewsUserModel;
    this.models[PublicModels.GetSponsorByIdModel] = getSponserByIdModel;

    this.models[PublicModels.GetTokensByForm] = getTokensByForm;
    this.models[PublicModels.GetCkeyToken] = getCkeyToken;
    this.models[PublicModels.GetTokensByRefreshToken] = getTokenByRefreshToken;
    this.models[PublicModels.GetTokensByCkey] = getTokensByCkey;
    this.models[PublicModels.VerifyRecaptchaModel] = verifyRecaptcha;
    this.models[PublicModels.GetUserByAccessToken] = getUserByAccessToken;
  }

  prepareModelsFromRequest(
    models: string[],
    params: Record<string, Record<string, unknown>>,
  ): ExecuteModelsParams['models'] {
    const preparedModels: {
      name: string;
      model: Model<unknown, unknown>;
      params: Record<string, unknown>;
      isPrivate: boolean;
    }[] = [];

    if (!models || models.length === 0)
      throw new UnknownModelException({
        message: 'no_models_provided',
      });

    for (const model of models) {
      const paramsForModel =
        Guard.isEmpty(params[model]) || !params[model] ? {} : params[model];

      if (publicModels[model] && this.models[model]) {
        preparedModels.push({
          name: model,
          model: this.models[model],
          params: typeof paramsForModel === 'object' ? paramsForModel : {},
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
            message: 'internal_server_error',
          }).toBaseHttpErrorResponse();
        }
      }
    }

    return responses;
  }
}
