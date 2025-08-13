import { Module } from '@nestjs/common';
import { ModelsModule } from './http/models.module';

@Module({
  imports: [ModelsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
