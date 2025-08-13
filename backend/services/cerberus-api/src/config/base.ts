import { ConfigModule } from '@nestjs/config';

ConfigModule.forRoot();

export const BASE_CONFIG = {
  JWT_TOKEN: process.env.JWT_TOKEN,
  SESSION_TOKEN: process.env.SESSION_TOKEN,
  RECAPTCHA_TOKEN: process.env.RECAPTCHA_TOKEN,
};
