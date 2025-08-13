import { Model } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { StepEntityResponse } from "@core/domain/entity";
import { GetAllStepsUseCase } from "@core/use-cases/query";

@Injectable()
export class GetAllStepsModel
  implements Model<{}, { steps: StepEntityResponse[] }>
{
  constructor(private getAllSteps: GetAllStepsUseCase) {}

  public async action(params: {
    regionId: number;
  }): Promise<{ steps: StepEntityResponse[] }> {
    return { steps: await this.getAllSteps.execute(params) };
  }

  public validate(): void {
    return;
  }
}
