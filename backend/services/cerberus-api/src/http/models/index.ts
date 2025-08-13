import { ModelList } from '@lib/models';
import { PublicModels } from '../public-models';

import { RegisterNewUserModel } from './registration/register-new-user.model';
import { CheckEmailUniqueModel } from './registration/check-email-unique.model';
import { CheckPhonenumberUniqueModel } from './registration/check-phonenumber-unique.model';
import { GetSponsorByIdModel } from './registration/get-sponsor-by-id.model';

import { GetTokensByFormModel } from './authorization/get-tokens-by-form';
import { GetCkeyTokenModel } from './authorization/get-ckey-token';
import { GetTokensByRefreshTokenModel } from './authorization/get-tokens-by-refresh-token';
import { GetTokensByCkeyModel } from './authorization/get-tokens-by-ckey';
import { VerifyRecaptchaModel } from './recaptcha/verify-recaptcha';
import { GetUserByAccessTokenModel } from './user/get-user-by-at';

const publicModels: ModelList = {
  // Registration
  [PublicModels.RegisterNewUserModel]: RegisterNewUserModel,
  [PublicModels.CheckEmailUniqueModel]: CheckEmailUniqueModel,
  [PublicModels.CheckPhonenumberUniqueModel]: CheckPhonenumberUniqueModel,
  [PublicModels.GetSponsorByIdModel]: GetSponsorByIdModel,

  // Authorization
  [PublicModels.GetTokensByForm]: GetTokensByFormModel,
  [PublicModels.GetCkeyToken]: GetCkeyTokenModel,
  [PublicModels.GetTokensByCkey]: GetTokensByCkeyModel,
  [PublicModels.GetTokensByRefreshToken]: GetTokensByRefreshTokenModel,

  // External
  [PublicModels.VerifyRecaptchaModel]: VerifyRecaptchaModel,
  [PublicModels.GetUserByAccessToken]: GetUserByAccessTokenModel,
};

export const authModelsMap: Record<string, boolean> = {
  [PublicModels.GetUserByAccessToken]: true,
  [PublicModels.GetCkeyToken]: true,
};

export const cerberusModels = [
  RegisterNewUserModel,
  CheckEmailUniqueModel,
  CheckPhonenumberUniqueModel,
  GetSponsorByIdModel,

  GetTokensByFormModel,
  GetCkeyTokenModel,
  GetTokensByRefreshTokenModel,
  GetTokensByCkeyModel,

  VerifyRecaptchaModel,
  GetUserByAccessTokenModel,
];

export { publicModels };
