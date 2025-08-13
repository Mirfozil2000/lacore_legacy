export const phoneStringToNumber = (phone: string) =>
  phone
      .replace(" ", "")
      .replace("+", "")
      .replace("(", "")
      .replace(")", "");
