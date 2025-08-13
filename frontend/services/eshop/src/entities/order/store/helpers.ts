// const commonSdekTariffs = [136, 234, 368, 378];
// const expressSdekTariffs = [779, 483, 486];

export function getDeliveryPrice({
  deliveryTypeSlug,
  deliveryPrice,
  // sdekTariff,
  cartPoints,
}: {
  deliveryTypeSlug: "sdek" | "pickup";
  deliveryPrice: number;
  // sdekTariff: number;
  cartPoints: number;
}) {
  if (deliveryTypeSlug === "pickup") {
    return 0;
  }
  // если экспресс доставка, то ставим полную сумму
  // if (expressSdekTariffs.includes(sdekTariff)) {
  //   return deliveryPrice;
  // }
  if (cartPoints >= 51 && cartPoints <= 100) {
    return 150;
  } else if (cartPoints >= 101) {
    return 100;
  } else {
    return deliveryPrice;
  }
}
