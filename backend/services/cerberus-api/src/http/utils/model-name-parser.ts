export const modelNameParser = (modelName?: unknown): string[] => {
  if (!modelName) {
    return [];
  }

  return `${modelName ?? ''}`.trim().toLowerCase().split(',').filter(Boolean);
};
