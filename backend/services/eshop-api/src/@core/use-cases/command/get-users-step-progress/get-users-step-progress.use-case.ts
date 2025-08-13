import { Injectable } from "@nestjs/common";
import { classValidatorErrorParser } from "@core/helpers";
import { GetUsersStepProgressByDateCommand } from "./get-users-step-progress.command";
import { StepProgressMapper } from "@core/domain/repository/step-progress/step-progress.mapper";
import { YearMonth } from "@core/use-cases/helpers";
import {
  StepProgressRepository,
  StepRepository,
  UserRepository,
  UsersPersonalPointsRepository,
} from "@core/domain/repository";
import {
  StepProgressEntity,
  StepProgressEntityResponse,
  UserPPRepsonse,
  UsersPersonalPointsEntity,
} from "@core/domain/entity";
import { CommandProps } from "@lib/domain/command.base";
import { RegionVO } from "@core/domain/values-object";
import { Transact } from "@lib/domain/repository.base";

@Injectable()
export class GetUsersStepProgressByDateUseCase {
  constructor(
    private stepProgressRepo: StepProgressRepository,
    private stepRepo: StepRepository,
    private userPP: UsersPersonalPointsRepository,
    private mapper: StepProgressMapper,
    private userRepo: UserRepository,
    private yearMonth: YearMonth
  ) {}

  async execute(
    request: CommandProps<GetUsersStepProgressByDateCommand>,
    tx?: Transact
  ): Promise<StepProgressEntityResponse> {
    try {
      const query = new GetUsersStepProgressByDateCommand({ ...request });
      await query.validate();

      // получаем сразу историю прогрессов
      const progress = await this.stepProgressRepo.getAllByUserId(
        { ...query, getCurrentStepDetails: true },
        tx
      );

      if (!progress?.length || progress === null) {
        let userPPId: number;
        // проверяем, завели ли ему уже активность в этом месяце
        const existiongUserPP = await this.userPP.findByUserIdAndDate(
          { ...query, yearMonth: +this.yearMonth.now() },
          tx
        );
        if (existiongUserPP?.id) {
          userPPId = existiongUserPP.id;
        } else {
          // если нет, заводим
          const userPPEntity = UsersPersonalPointsEntity.create({
            userId: query.userId,
            region: new RegionVO({ id: query.regionId }),
            personalPoints: 0,
            yearMonth: +this.yearMonth.now(),
          });
          const newUserPP = await this.userPP.create(userPPEntity, tx);
          userPPId = newUserPP.id;
        }

        const newCurrentStep = await this.stepRepo.findByStepNumber({
          step: 1,
          ...query,
        });

        const newNextStep = await this.stepRepo.findByStepNumber({
          step: 2,
          regionId: query.regionId,
        });

        const newStepProgressRecord = StepProgressEntity.create({
          userId: query.userId,
          currentStepId: newCurrentStep.id,
          nextStepId: newNextStep.id,
          userActivityId: userPPId,
          yearMonth: +this.yearMonth.now(),
        });
        const newStepProgressEntity = await this.stepProgressRepo.create(
          newStepProgressRecord,
          tx
        );
        // создаем новую запись в прогрессе по шагам (первую)
        return this.mapper.toResponse(newStepProgressEntity);
      }

      if (progress?.[0]?.getProps()?.isInProgram === false) {
        // если вылетел из программы, шаги вообще не отправляем
        return { isInProgram: false };
      }

      const progressFromStartToNow = [...progress].reverse();

      const progressRecordsThatNeedsGroupAmount = progress.filter((entity) => {
        const stepStep = entity.getProps().currentStep.getProps().step;
        return stepStep >= 7 && stepStep <= 9;
      });

      let canCollectGroupAmount = false;
      let leavesPointsSumByYearMonth = {};

      if (progressRecordsThatNeedsGroupAmount?.length) {
        canCollectGroupAmount = true;
      }
      if (canCollectGroupAmount) {
        // TODO: сейчас тут получают только ближайшие листья,не всю структуру, доделать
        const leaves = await this.userRepo.findUsersBySponsorId(query.userId);
        if (leaves?.length) {
          leavesPointsSumByYearMonth = leaves?.reduce((acc, leaf) => {
            let userObj = acc;
            leaf.UsersPersonalPoints.forEach((userPP) => {
              userObj = {
                ...userObj,
                [userPP.year_month]:
                  (userObj?.[userPP.year_month] || 0) + userPP.personal_points,
              };
            });
            return userObj;
          }, {});
        }
      }

      let isInProgram = true;

      const currentMonthProgress = progress.filter(
        (entity) => entity.getProps().yearMonth === this.yearMonth.now()
      )?.[0];

      progressFromStartToNow.forEach((monthlyProgress) => {
        // и в любом случае делаем проверку по порядку
        const props = monthlyProgress.getProps();
        const { personalPoints } = props?.usersPersonalPoints.getProps();
        const { bonusPrice } = props?.currentStep?.getProps();

        const enoughPersonalAmountWOLeaves = // проверка на ЛО без листьев
          personalPoints && personalPoints >= bonusPrice;
        const hasActiveLeavesThisMonth =
          (leavesPointsSumByYearMonth?.[props.yearMonth] || 0) > 0;
        const enoughPersonalAmountWithLeaves = // проверка на ЛО с лллистьями
          hasActiveLeavesThisMonth && personalPoints && personalPoints >= 100;
        const enoughGroupAmount = // проверка ГО (без ЛО)
          hasActiveLeavesThisMonth &&
          leavesPointsSumByYearMonth?.[props.yearMonth] >= bonusPrice - 100;

        if (
          !currentMonthProgress?.id ||
          (currentMonthProgress?.id &&
            currentMonthProgress?.id !== monthlyProgress.id)
        ) {
          // если запись еще не текущего месяца (мы смотрим с конца), то просто чекаем
          // если не прошел в прошлом месяце, делаем пометку, чтоб поменять в текущем месяце
          if (
            canCollectGroupAmount &&
            hasActiveLeavesThisMonth &&
            (!enoughPersonalAmountWithLeaves || !enoughGroupAmount)
          ) {
            isInProgram = false;
          } else if (!enoughPersonalAmountWOLeaves) {
            isInProgram = false;
          }

          // проверка на то, в программе ли он вообще
          if (
            !monthlyProgress.getProps().isInProgram ||
            !monthlyProgress.getProps().isStepDone
          ) {
            // если не прошел в прошлом месяце, делаем пометку, чтоб поменять в текущем месяце
            isInProgram = false;
          }
        } else {
          // если текущий месяц есть в истории, то чекаем и меняем при необходимости
          if (
            hasActiveLeavesThisMonth && // если у него есть листья-миньоны
            enoughPersonalAmountWithLeaves && // и ему хватает баллов ЛО
            enoughGroupAmount && // и хватает баллов по структуре
            props.isStepDone === false // выполнение, но не отмечено
          ) {
            const stepDone = { propName: "isStepDone", value: true };
            currentMonthProgress.setProp(stepDone);
          } else if (
            hasActiveLeavesThisMonth && // если у него есть листья-миньоны
            (!enoughPersonalAmountWithLeaves || // и ему не хватает баллов ЛО
              !enoughGroupAmount) && // или баллов по структуре
            props.isStepDone === true // а выполнение отмечено
          ) {
            const stepNotDone = { propName: "isStepDone", value: false };
            currentMonthProgress.setProp(stepNotDone);
          } else if (
            enoughPersonalAmountWOLeaves &&
            props.isStepDone === false
          ) {
            // если шаг выполнен по баллам, но не помечен, меняем прямо в currentMonthProgress, чтоб в конце только его обновить
            const stepDone = { propName: "isStepDone", value: true };
            currentMonthProgress.setProp(stepDone);
          } else if (
            !enoughPersonalAmountWOLeaves &&
            props.isStepDone === true
          ) {
            // если шаг не выполнен по баллам, но помечен, меняем
            const stepNotDone = { propName: "isStepDone", value: false };
            currentMonthProgress.setProp(stepNotDone);
          }

          const notInProgram = { propName: "isInProgram", value: false };
          if (!props.isInProgram) {
            currentMonthProgress.setProp(notInProgram);
          }
        }
      });

      const hasActiveLeavesThisMonth =
        (leavesPointsSumByYearMonth?.[this.yearMonth.now()] || 0) > 0;

      if (!isInProgram && currentMonthProgress?.id) {
        const notInProgram = { propName: "isInProgram", value: false };
        currentMonthProgress.setProp(notInProgram);
        await this.stepProgressRepo.update(currentMonthProgress, tx);
        return { isInProgram };
      } else if (
        isInProgram &&
        progress?.[0]?.getProps().yearMonth === this.yearMonth.now()
      ) {
        if (hasActiveLeavesThisMonth && canCollectGroupAmount) {
          return this.mapper.toResponse(progress?.[0], {
            hasLeaves: true,
            leavesPointsSumThisMonth:
              leavesPointsSumByYearMonth?.[this.yearMonth.now()] || 0,
            leavesGoal:
              progress?.[0].getProps().currentStep?.getProps().bonusPrice -
                100 || 0,
          });
        } else {
          return this.mapper.toResponse(progress?.[0]);
        }
      } else if (
        isInProgram &&
        progress?.[0]?.getProps().yearMonth !== this.yearMonth.now() &&
        progress?.[0]?.getProps().nextStepId
      ) {
        // т.е. если он еще в программе и есть следующий шаг, то делаем новую запись
        const newCurrentStep = await this.stepRepo.findByStepNumber(
          { ...query, step: progress?.[0]?.getProps().nextStepId },
          tx
        );

        let canCollectGroupAmountForNewRec = false;
        let leavesPointsSumByYearMonthForNewRec = {};

        if (
          newCurrentStep.getProps().step >= 7 &&
          newCurrentStep.getProps().step <= 9
        ) {
          canCollectGroupAmountForNewRec = true;
        }

        if (canCollectGroupAmountForNewRec) {
          // TODO: сейчас тут получают только ближайшие листья,не всю структуру, доделать
          const leaves = await this.userRepo.findUsersBySponsorId(query.userId);
          if (leaves?.length) {
            leavesPointsSumByYearMonthForNewRec = leaves?.reduce(
              (acc, leaf) => {
                let userObj = acc;
                leaf.UsersPersonalPoints.forEach((userPP) => {
                  userObj = {
                    ...userObj,
                    [userPP.year_month]:
                      (userObj?.[userPP.year_month] || 0) +
                      userPP.personal_points,
                  };
                });
                return userObj;
              },
              {}
            );
          }
        }

        const hasActiveLeavesForNewRec =
          leavesPointsSumByYearMonthForNewRec?.[this.yearMonth.now() || 0] > 0;

        const newNextStep =
          newCurrentStep.getProps().step !== 9 // если шаг не последний в программе
            ? await this.stepRepo.findByStepNumber(
                { step: progress?.[0]?.getProps().nextStepId + 1, ...query },
                tx
              )
            : { id: undefined };
        let userPPId: number;

        // проверяем, завели ли ему уже активность в этом месяце
        const existiongUserPP = await this.userPP.findByUserIdAndDate(
          { ...query, yearMonth: +this.yearMonth.now() },
          tx
        );

        if (existiongUserPP?.id) {
          userPPId = existiongUserPP.id;
        } else {
          // если нет, заводим
          const userPPEntity = UsersPersonalPointsEntity.create({
            userId: query.userId,
            region: new RegionVO({ id: query.regionId }),
            personalPoints: 0,
            yearMonth: +this.yearMonth.now(),
          });
          const newUserPP = await this.userPP.create(userPPEntity, tx);
          userPPId = newUserPP.id;
        }

        const newStepProgressRecord = StepProgressEntity.create({
          userId: query.userId,
          currentStepId: newCurrentStep?.id,
          nextStepId: newNextStep?.id,
          userActivityId: userPPId,
          yearMonth: +this.yearMonth.now(),
        });

        // создаем новый элемент
        const newStepProgressEntity = await this.stepProgressRepo.create(
          newStepProgressRecord,
          tx
        );
        if (canCollectGroupAmountForNewRec && hasActiveLeavesForNewRec) {
          return this.mapper.toResponse(newStepProgressEntity, {
            hasLeaves: true,
            leavesPointsSumThisMonth:
              leavesPointsSumByYearMonthForNewRec?.[this.yearMonth.now()] || 0,
            leavesGoal:
              progress?.[0].getProps().currentStep?.getProps().bonusPrice -
                100 || 0,
          });
        } else {
          return this.mapper.toResponse(newStepProgressEntity);
        }
      } else if (isInProgram && !progress?.[0]?.getProps().nextStepId) {
        // программа закончена, обновялем последний элемент в таблице по пользователю, чтоб в следующий раз сразу проваливаться в первую проверку, мол
        // если у последней записи в бд isInProgram === false, то больше не в системе
        await this.stepProgressRepo.update(progress?.[progress?.length - 1]);

        return { isInProgram: false };
      }
    } catch (err) {
      classValidatorErrorParser(
        err,
        "get_users_step_progress_by_date_use_case"
      );
    }
  }
}
