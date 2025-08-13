export function translateWalletOperationDetails(string: string) {
  if (string.includes("order payment"))
    return string.replace("order payment #", "Оплата заказа №");
  if (string.includes("order canceled before payment"))
    return string.replace(
      "order canceled before payment #",
      "Отмена до оплаты, заказ №"
    );
  if (string.includes("order canceled after payment"))
    return string.replace(
      "order canceled after payment, sum returned to wallet #",
      "Отмена после оплаты, заказ №"
    );
  if (string.includes("personal sale for"))
    return string.replace("personal sale for", "Ваша зарплата за"); // зп за месяц
  return string;
}
