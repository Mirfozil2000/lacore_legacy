import { ValuesObjectCache } from "@core/cache/values-object.cache";
import { Mapper } from "@lib/domain/mapper.base";
import { Injectable } from "@nestjs/common";
import { StepProgressByUserByMonth } from "@prisma/client";
import {
  StepProgressEntity,
  StepProgressEntityResponse,
  UsresPersonalPointsResponse,
} from "@core/domain/entity";
import { StepProgressDbRecordType } from "./step-progress.mapper-types";
import { StepMapper } from "../step/step.mapper";
import { YearMonth } from "@core/use-cases/helpers";
import { UsersPersonalPointsMapper } from "../users-personal-points/users-personal-points.mapper";

type SystemFields = "created_at" | "updated_at" | "deleted_at";

@Injectable()
export class StepProgressMapper
  implements
    Mapper<
      StepProgressEntity,
      Omit<StepProgressByUserByMonth | StepProgressDbRecordType, SystemFields>,
      unknown
    >
{
  constructor(
    private stepMapper: StepMapper,
    private userPPMapper: UsersPersonalPointsMapper,
    private yearMonth: YearMonth
  ) {}

  toDatabase(entity: StepProgressEntity) {
    const props = entity.getProps();
    return {
      id: entity.id || undefined,
      user_id: props.userId,
      current_step_id: props.currentStepId || props.currentStep.id,
      next_step_id: props.nextStepId || props?.nextStep?.id,
      year_month: props.yearMonth,
      is_step_done: props.isStepDone,
      is_in_program: props.isInProgram,
      is_step_bought: props.isStepBought,
      user_activity_id: props.userActivityId,
    };
  }

  async toEntity(
    dbRecord: StepProgressDbRecordType
  ): Promise<StepProgressEntity> {
    return new StepProgressEntity({
      props: {
        userId: dbRecord.user_id,
        currentStepId: dbRecord.current_step_id,
        nextStepId: dbRecord.next_step_id,
        currentStep: dbRecord?.CurrentStep
          ? await this.stepMapper.toEntity(dbRecord.CurrentStep)
          : undefined,
        nextStep: dbRecord?.NextStep
          ? await this.stepMapper.toEntity(dbRecord.NextStep)
          : undefined,
        usersPersonalPoints: dbRecord?.UsersPersonalPoints
          ? await this.userPPMapper.toEntity(dbRecord?.UsersPersonalPoints)
          : undefined,
        userActivityId: dbRecord?.user_activity_id || undefined,
        yearMonth: dbRecord?.year_month || this.yearMonth.now(),
        isStepDone: dbRecord?.is_step_done,
        isStepBought: dbRecord?.is_step_bought,
        isInProgram: dbRecord?.is_in_program,
      },
      id: dbRecord?.id || undefined,
    });
  }

  toResponse(
    entity: StepProgressEntity,
    leavesInfo?: {
      hasLeaves: boolean;
      leavesPointsSumThisMonth: number;
      leavesGoal: number;
    }
  ): StepProgressEntityResponse {
    const { region, ...otherFields } = entity
      .getProps()
      .usersPersonalPoints.getProps();
    const usersActivityThisMonth: UsresPersonalPointsResponse = {
      ...otherFields,
      regionId: region.id,
      regionSlug: region.slug,
    };

    return {
      id: entity.getProps().id,
      hasLeaves: leavesInfo?.hasLeaves || false,
      leavesPointsSumThisMonth: leavesInfo?.leavesPointsSumThisMonth,
      leavesGoal: leavesInfo?.leavesGoal,
      currentStepId: entity.getProps().currentStepId,
      nextStepId: entity.getProps().nextStepId,
      currentStep: entity.getProps()?.currentStep
        ? this.stepMapper.toResponse(entity.getProps().currentStep)
        : undefined,
      nextStep: entity.getProps()?.nextStep
        ? this.stepMapper.toResponse(entity.getProps().nextStep)
        : undefined,
      yearMonth: entity.getProps().yearMonth,
      usersActivityThisMonth,
      isStepDone: entity.getProps().isStepDone,
      isStepBought: entity.getProps().isStepBought,
      isInProgram: entity.getProps().isInProgram,
    };
  }
}
