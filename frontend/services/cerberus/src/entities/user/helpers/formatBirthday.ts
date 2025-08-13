export const formatBirthday = (birthday: Date): string => {
  const month = String(birthday.getMonth() + 1).padStart(2, '0');
  const day = String(birthday.getDate()).padStart(2, '0');
  const year = birthday.getFullYear();

  return `${day}/${month}/${year}`;
};
