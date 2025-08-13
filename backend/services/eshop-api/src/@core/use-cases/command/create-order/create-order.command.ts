import { Command, CommandProps } from "@lib/domain/command.base";
import { CannotChangeWalletNumber } from "@lib/exception";
import { IsNumber, IsObject, IsOptional, IsString } from "class-validator";
export class CreateOrderCommand extends Command {
  @IsNumber()
  userId: number;

  @IsNumber()
  regionId: number;

  @IsOptional()
  @IsNumber()
  decreaseAmountInCurrencyInWallet?: number;

  @IsString()
  deliveryTypeSlug: string;

  @IsNumber()
  deliveryPrice: number;

  @IsString()
  deliveryAdress: string;

  // card payment data

  @IsString()
  recepientSurname: string;

  @IsString()
  recepientMiddlename: string;

  @IsString()
  recepientName: string;

  @IsString()
  recepientPhonenumber: string;

  @IsOptional()
  @IsNumber()
  sdekTariff?: number;

  constructor(props: CommandProps<CreateOrderCommand>) {
    super(props);

    this.userId = props.userId;
    this.regionId = props.regionId;
    this.decreaseAmountInCurrencyInWallet =
      props.decreaseAmountInCurrencyInWallet;
    this.deliveryTypeSlug = props.deliveryTypeSlug;
    this.deliveryPrice = props.deliveryPrice;
    this.deliveryAdress = props.deliveryAdress;
    this.sdekTariff = props.sdekTariff;
    // card payment data
    this.recepientSurname = props.recepientSurname;
    this.recepientMiddlename = props.recepientMiddlename;
    this.recepientName = props.recepientName;
    this.recepientPhonenumber = props.recepientPhonenumber;

    if (
      this.decreaseAmountInCurrencyInWallet &&
      !Number.isInteger(this.decreaseAmountInCurrencyInWallet)
    ) {
      throw new CannotChangeWalletNumber({
        message: "number-is-not-correct",
        details: {
          decreaseAmountInCurrencyInWallet:
            this.decreaseAmountInCurrencyInWallet,
        },
      });
    }
  }
}
