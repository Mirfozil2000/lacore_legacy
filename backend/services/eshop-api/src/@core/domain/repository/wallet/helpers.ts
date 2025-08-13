import { Injectable } from "@nestjs/common";
import { WalletRepository } from "./wallet.repository";

const multiply = (x: number, y: number) => Math.imul(x * 100, y * 100) / 10000;

@Injectable()
export class ManageFiatAndPoints {
  constructor(private walletRepo: WalletRepository) {}

  public getNewWalletBalance = async (
    fiatAmount: number,
    walletAmount: number,
    currencyId: number,
    type: "decrease" | "increase"
  ) => {
    const rate = await this.walletRepo.getPersonalPointsFiatRate(currencyId);
    const walletAmountInCurrency = multiply(walletAmount, rate);

    let newWalletAmountInCurrency = 0;
    if (type === "decrease") {
      newWalletAmountInCurrency = walletAmountInCurrency - fiatAmount;
    } else {
      newWalletAmountInCurrency = walletAmountInCurrency + fiatAmount;
    }
    const newWalletAmountInPoints = newWalletAmountInCurrency / rate;
    return newWalletAmountInPoints;
  };

  public getFiatPointsAndRateObj = async (
    fiatAmount: number,
    currencyId: number
  ) => {
    const rate = await this.walletRepo.getPersonalPointsFiatRate(currencyId);

    return {
      fiatAmount,
      pointsAmount: fiatAmount / rate,
      fiatPointsRate: rate,
    };
  };
}
