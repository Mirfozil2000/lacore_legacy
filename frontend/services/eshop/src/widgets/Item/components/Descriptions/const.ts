export enum Keys {
  DESCRIPTION = "description",
  COMPOSITION = "composition",
  USAGE = "usage",
}

export const ItemInfoStepsTranslate = {
  [Keys.DESCRIPTION]: "Описание",
  [Keys.COMPOSITION]: "Состав",
  [Keys.USAGE]: "Как применять",
};

export const order = [Keys.DESCRIPTION, Keys.COMPOSITION, Keys.USAGE];

export const translation: Record<Keys, string> = {
  [Keys.DESCRIPTION]: ItemInfoStepsTranslate[Keys.DESCRIPTION],
  [Keys.COMPOSITION]: ItemInfoStepsTranslate[Keys.COMPOSITION],
  [Keys.USAGE]: ItemInfoStepsTranslate[Keys.USAGE],
};
