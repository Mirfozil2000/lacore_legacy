import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { StepProgressEntityResponse } from "@core/domain/entity";
import { GetUsersStepProgressByDateUseCase } from "@core/use-cases/command";

interface GetUsersStepProgress {
  yearMonth: number;
  regionId: number;
}
@Injectable()
export class GetUsersStepProgressModel
  implements Model<GetUsersStepProgress, StepProgressEntityResponse>
{
  constructor(private getProgress: GetUsersStepProgressByDateUseCase) {}
  public async action(
    params: GetUsersStepProgress,
    headers: RequestHeaders
  ): Promise<StepProgressEntityResponse> {
    return this.getProgress.execute({
      ...params,
      ...headers,
      getCurrentStepDetails: true,
    });
  }
  public validate(): void {
    return;
  }
}
