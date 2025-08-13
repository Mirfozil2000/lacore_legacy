type IncludeType = {
  UsersPersonalPoints: true;
  CurrentStep:
    | boolean
    | {
        include: {
          StepsItemsGroups: {
            include: {
              Item: {
                include: { ItemsPrices: true; ItemsPersonalPoints: true };
              };
            };
          };
          StepsPrices: true;
        };
      };
  NextStep:
    | boolean
    | {
        include: {
          StepsItemsGroups: {
            include: {
              Item: {
                include: { ItemsPrices: true; ItemsPersonalPoints: true };
              };
            };
          };
          StepsPrices: true;
        };
      };
};

export function includeSomeFieldsInStepProgress({
  getCurrentStepDetails,
  getNextStepDetails,
}: {
  getCurrentStepDetails?: boolean;
  getNextStepDetails?: boolean;
}): IncludeType {
  return {
    UsersPersonalPoints: true,
    CurrentStep: getCurrentStepDetails
      ? {
          include: {
            StepsItemsGroups: {
              include: {
                Item: {
                  include: { ItemsPrices: true, ItemsPersonalPoints: true },
                },
              },
            },
            StepsPrices: true,
          },
        }
      : false,
    NextStep: getNextStepDetails
      ? {
          include: {
            StepsItemsGroups: {
              include: {
                Item: {
                  include: { ItemsPrices: true, ItemsPersonalPoints: true },
                },
              },
            },
            StepsPrices: true,
          },
        }
      : false,
  };
}
