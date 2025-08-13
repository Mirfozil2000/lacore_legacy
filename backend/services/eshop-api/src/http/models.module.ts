import { Module, Provider } from "@nestjs/common";
import { ModelsController } from "./models.controller";
import { ModelsService } from "./models.service";
import { eshopModels } from "./models";
import { CoreModule } from "@core/core.module";

const Models: Provider[] = [...eshopModels];

@Module({
  imports: [CoreModule],
  controllers: [ModelsController],
  providers: [ModelsService, ...Models],
})
export class ModelsModule {}
