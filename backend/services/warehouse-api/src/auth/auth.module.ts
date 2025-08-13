import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { AuthGuard } from './auth.guard';
import config from '../config/configuration';

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: config().jwtSecret,
      signOptions: { expiresIn: '1500d' },
    }),
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
  controllers: [],
  exports: [],
})
export class AuthModule {}
