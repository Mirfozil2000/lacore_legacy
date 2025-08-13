import { Module, Provider } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';

import { commands, queries } from './use-cases';
import {
  RepositoryModule,
  domainMappers,
} from './domain/repository/repository.module';

const commandHandlers: Provider[] = [...commands];
const queryHandlers: Provider[] = [...queries];

@Module({
  imports: [CqrsModule, RepositoryModule],
  providers: [...commandHandlers, ...queryHandlers, ...domainMappers],
  exports: [...commandHandlers, ...queryHandlers],
})
export class CoreModule {}
