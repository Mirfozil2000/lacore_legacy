/*
  Всякие общие проверки (не привязанные к конкретному проекту)
  и к предметной области
*/
export class Guard {
  /**
   * Из нета штука на проверку пустое ли значение
   */
  static isEmpty(value: unknown): boolean {
    if (typeof value === "number" || typeof value === "boolean") {
      return false;
    }
    if (typeof value === "undefined" || value === null) {
      return true;
    }
    if (value instanceof Date) {
      return false;
    }
    if (value instanceof Object && !Array.isArray(Object.keys(value))) {
      return true;
    }
    if (Array.isArray(value)) {
      if (value.length === 0) {
        return true;
      }
      if (value.every((item) => Guard.isEmpty(item))) {
        return true;
      }
    }
    if (value === "") {
      return true;
    }

    return false;
  }
}
