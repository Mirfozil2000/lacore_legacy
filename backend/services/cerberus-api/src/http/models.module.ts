import { Module, Provider } from '@nestjs/common';
import { ModelsController } from './models.controller';
import { ModelsService } from './models.service';
import { cerberusModels } from './models';
import { CoreModule } from '@core/core.module';
import { RecaptchaApi } from '@external/recaptcha';

const CerberusModels: Provider[] = [...cerberusModels];
const ExternalServices: Provider[] = [RecaptchaApi];

@Module({
  imports: [CoreModule],
  controllers: [ModelsController],
  providers: [ModelsService, ...CerberusModels, ...ExternalServices],
})
export class ModelsModule {}
