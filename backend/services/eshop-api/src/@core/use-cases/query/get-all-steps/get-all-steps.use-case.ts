import { Injectable } from "@nestjs/common";
import { GetAllStepsQuery } from "./get-all-steps.query";
import { classValidatorErrorParser } from "@core/helpers";
import { QueryProps } from "@lib/domain/query.base";
import { StepRepository, StepMapper } from "@core/domain/repository";
import { StepEntityResponse } from "@core/domain/entity";

@Injectable()
export class GetAllStepsUseCase {
  constructor(
    private stepRepository: StepRepository,
    private stepMapper: StepMapper
  ) {}

  async execute(
    request: QueryProps<GetAllStepsQuery>
  ): Promise<StepEntityResponse[]> {
    try {
      const query = new GetAllStepsQuery({ ...request });
      await query.validate();

      const entityItems = await this.stepRepository.findAll({ ...query });

      return entityItems.map((el) => this.stepMapper.toResponse(el));
    } catch (err) {
      classValidatorErrorParser(err, "get_all_steps_use_case");
    }
  }
}
