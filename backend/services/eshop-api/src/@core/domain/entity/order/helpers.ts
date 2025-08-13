import { RU_REGION_ID } from "@lib/constants";

// const commonSdekTariffs = [136, 234, 368, 378];
const expressSdekTariffs = [779, 483, 486];

export function getDeliveryPriceByRegion(props: {
  amount: number;
  pointsSum: number;
  regionId: number;
  deliverySlug: string;
  sdekTariff?: number;
}) {
  const { amount, pointsSum, regionId, deliverySlug, sdekTariff } = props;
  switch (regionId) {
    case RU_REGION_ID:
      // если самовывоз, ставим ноль
      if (deliverySlug === "pickup") return 0;
      // если экспресс доставка, то ставим полную сумму
      if (expressSdekTariffs.includes(sdekTariff)) return amount;
      let deliveryPrice = amount;
      if (pointsSum >= 51 && pointsSum <= 100) {
        deliveryPrice = 150;
      } else if (pointsSum >= 101) {
        deliveryPrice = 100;
      }
      return deliveryPrice;
      break;

    default:
      break;
  }
}
