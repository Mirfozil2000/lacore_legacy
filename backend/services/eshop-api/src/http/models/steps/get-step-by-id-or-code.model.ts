import { Model } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { StepEntityResponse } from "@core/domain/entity";
import { GetStepByIdOrCodeUseCase } from "@core/use-cases/query";

@Injectable()
export class GetStepByIdOrCodeModel implements Model<{}, StepEntityResponse> {
  constructor(private getStep: GetStepByIdOrCodeUseCase) {}

  public async action(params: {
    regionId: number;
    stepId?: number;
    stepCode?: string;
  }): Promise<StepEntityResponse> {
    return this.getStep.execute(params);
  }

  public validate(): void {
    return;
  }
}
