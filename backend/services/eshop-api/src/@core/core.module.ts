import { Module, Provider } from "@nestjs/common";

import { commands, queries } from "./use-cases";
import { DB } from "./db/prisma.service";
import { RepositoryModule } from "./domain/repository/repository.module";
import { helpers } from "./use-cases/helpers";

const queryHandlers: Provider[] = [...queries];
const commandHandlers: Provider[] = [...commands];
const helperHandlers: Provider[] = [...helpers];

@Module({
  imports: [RepositoryModule],
  providers: [...queryHandlers, ...commandHandlers, ...helperHandlers, DB],
  exports: [...queryHandlers, ...commandHandlers, ...helperHandlers],
})
export class CoreModule {}
