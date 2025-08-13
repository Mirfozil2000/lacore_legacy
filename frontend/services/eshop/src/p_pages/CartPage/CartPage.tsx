"use client";

import { FC, useCallback, useEffect, useMemo } from "react";

import { useLinearStepper } from "@lacore/components";
import { useUnit } from "effector-react";
import { usePathname, useRouter } from "next/navigation";

import {
  $cartItemCodes,
  $cartLoading,
  $cartStep,
  CartSteps,
  clearCartDataForOrder,
  loadCart,
} from "@/entities/cart";
import { config } from "@/entities/config";
import { orderIsPaid } from "@/entities/order";
import { BreadCrumbs } from "@/features";
import { BlockLayout } from "@/layouts";
import { PageTitle, Skeleton } from "@/shared/components";
import {
  BottomFixedBlock,
  RightPanel,
  CartStepCircle,
  LoadingBottomFixedBlock,
} from "@/widgets";

import { CartStepper } from "./components";

const titles = {
  [CartSteps.CART_STEP]: "Корзина",
  [CartSteps.DELIVERY_STEP]: "Доставка",
  [CartSteps.CONFIRM_STEP]: "Подтверждение",
  [CartSteps.PAYMENT_STEP]: "Оплата",
};

const order = [
  CartSteps.CART_STEP,
  CartSteps.DELIVERY_STEP,
  CartSteps.CONFIRM_STEP,
  CartSteps.PAYMENT_STEP,
];

export type CartSearchParams = {
  searchParams: {
    successful_payment: string;
    order_paid: string;
    transaction_id: string;
  };
};

export const CartPage: FC<CartSearchParams> = ({ searchParams }) => {
  const isAuth = config.isAuth;

  const controls = useLinearStepper({ initialStepId: order[0], order });
  const router = useRouter();
  const pathname = usePathname();

  const progress = useMemo(
    () => (
      <CartStepCircle
        steps={order}
        activeStep={controls.activeStep}
        title={["Корзина", "Доставка", "Подтверждение", "Оплата"]}
      />
    ),
    [controls.activeStep]
  );

  const backToCart = useCallback(() => {
    controls.goToStep(CartSteps.CART_STEP);
  }, [controls]);

  const [cartLoading, cartItemCodes, cartStep] = useUnit([
    $cartLoading,
    $cartItemCodes,
    $cartStep,
  ]);

  const isLoading = useMemo(
    () =>
      cartLoading || (!Array.isArray(cartItemCodes) && !cartStep?.id && isAuth),
    [cartLoading, cartItemCodes, cartStep, isAuth]
  );

  useEffect(() => {
    if (isAuth) {
      loadCart();
    }
  }, [isAuth]);
  
  useEffect(() => {
    if (
      searchParams.successful_payment === "true" &&
      searchParams.order_paid &&
      searchParams.transaction_id
    ) {
      controls.goToStep(order[0]);
      orderIsPaid({
        orderId: +searchParams.order_paid,
        transactionId: searchParams.transaction_id,
      });
      clearCartDataForOrder();
      router.push(pathname);
    }
  }, [
    searchParams.successful_payment,
    searchParams.order_paid,
    searchParams.transaction_id,
    controls,
    router,
    pathname,
  ]);

  return (
    <>
      <BlockLayout bg="secondary" padding="breadCrumbs">
        <BreadCrumbs />
        <div className="hidden bTablet:block mt-9">{progress}</div>
        <PageTitle title={titles[controls.activeStep]} />
      </BlockLayout>
      <BlockLayout bg="secondary" padding="zero">
        <div className="w-full flex gap-[24px] max-mbTablet:flex-col pt-[24px] bPhone:pt-9 bTablet:pt-[52px] pb-10 sPhone:pb-[52px] sTablet:pb-[100px]">
          <div className="bg-white h-full w-full p-[24px] max-bPhone:px-[12px] flex flex-col gap-[24px] rounded-[28px]">
            {isLoading ? (
              <div>
                <div className="flex justify-between">
                  <Skeleton className="h-[45px] w-[240px]" />
                  <Skeleton className="h-[40px] w-[210px]" />
                </div>
                <Skeleton className="h-[230px] w-full mt-6" />
                <Skeleton className="h-[230px] w-full mt-6" />
                <Skeleton className="h-[230px] w-full mt-6" />
              </div>
            ) : (
              <CartStepper controls={controls} />
            )}
          </div>
          <RightPanel
            isLoading={isLoading}
            isAuth={isAuth}
            activeStep={controls.activeStep}
            nextStep={controls.next}
            goToStep={controls.goToStep}
            backToCart={backToCart}
          />
          {isLoading ? (
            <LoadingBottomFixedBlock />
          ) : (
            <BottomFixedBlock
              activeStep={controls.activeStep}
              nextStep={controls.next}
              goToStep={controls.goToStep}
              isAuth={isAuth}
            />
          )}
        </div>
      </BlockLayout>
    </>
  );
};
