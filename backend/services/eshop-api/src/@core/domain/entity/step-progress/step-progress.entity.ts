import { Entity } from "@lib/domain/entity.base";
import type { StepProgressEntityProps } from "./step-progress.types";
import { ArgumentInvalidException } from "@lib/exception";

/* Домен сущности прогресса шага */
export class StepProgressEntity extends Entity<StepProgressEntityProps> {
  static create(props: StepProgressEntityProps) {
    return new StepProgressEntity({
      id: props?.id || undefined, // базковый id, пока его не знаем
      props: {
        userId: props.userId,
        currentStepId: props.currentStepId,
        nextStepId: props.nextStepId,
        currentStep: props.currentStep,
        nextStep: props.nextStep,
        userActivityId: props.userActivityId,
        yearMonth: props.yearMonth,
        usersPersonalPoints: props.usersPersonalPoints,
        isStepDone:
          typeof props?.isStepDone === "boolean" ? props.isStepDone : false,
        isInProgram:
          typeof props?.isInProgram === "boolean" ? props.isInProgram : true,
        isStepBought:
          typeof props?.isStepDone === "boolean" ? props.isStepBought : false,
      },
    });
  }

  /**  Валидация прогресса шага только синхронные проверки хотим, чтоб кривая записб не смог создаться и попасть в базку */
  protected validate(): void {
    // хелпер для проверки свойств сущности
    const checkProp = (
      prop: any,
      name: string,
      validator: (value: any) => boolean
    ) => {
      if (!validator(prop)) {
        throw new ArgumentInvalidException({
          message: `entity_${name}_not_valid`,
        });
      }
    };

    if (
      this.props.currentStepId >= this.props?.nextStepId &&
      this.props?.nextStepId
    ) {
      throw new ArgumentInvalidException({
        message: `entity_currentStepId_nextStepId_not_valid`,
      });
    }

    checkProp(
      this.props.isStepDone,
      "isStepDone",
      (value) => typeof value === "boolean"
    );
    checkProp(
      this.props.isInProgram,
      "isInProgram",
      (value) => typeof value === "boolean"
    );

    const requiredProps = ["userId", "yearMonth"];
    for (const prop of requiredProps) {
      checkProp(this.props[prop], prop, (value) => Boolean(value));
    }
  }
}
