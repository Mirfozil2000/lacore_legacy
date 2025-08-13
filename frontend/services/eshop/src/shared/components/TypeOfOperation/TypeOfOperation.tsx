"use client";

import { FC } from "react";

import {
  CrossIcon,
  DoneTick,
  LoaderIcon,
  PlusIcon,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@lacore/components";
import { cva } from "class-variance-authority";

import {
  OrderStatusSlug,
  statusSlugTranslation,
} from "@/entities/order/store/type";
import {
  OperationTypes,
  operationSlugTranslation,
} from "@/widgets/WalletOperations/store/type";

const Variants = cva(
  "flex w-max px-[12px] gap-3 py-[6px]  rounded-[28px] justify-center items-center cursor-pointer",
  {
    variants: {
      type: {
        [OperationTypes.DEPOSIT]: "bg-green",
        [OperationTypes.CREDIT]: "bg-red",
        [OrderStatusSlug.NOT_PAID]: "bg-[#FFFCB4]",
        [OrderStatusSlug.PAID]: "bg-[#FFFCB4]",
        [OrderStatusSlug.IN_PROCESS_AT_WAREHOUSE]: "bg-[#FFFCB4]",
        [OrderStatusSlug.SENT_BY_SDEK]: "bg-[#FFFCB4]",
        [OrderStatusSlug.CANCELED]: "bg-red",
      },
    },
    defaultVariants: {
      type: OperationTypes.CREDIT,
    },
  }
);

const typeOfIcons = {
  [OperationTypes.DEPOSIT]: <PlusIcon />,
  [OperationTypes.CREDIT]: <CrossIcon />,
  [OrderStatusSlug.NOT_PAID]: <LoaderIcon size="16" />,
  [OrderStatusSlug.PAID]: <LoaderIcon size="16" />,
  [OrderStatusSlug.IN_PROCESS_AT_WAREHOUSE]: <DoneTick />,
  [OrderStatusSlug.SENT_BY_SDEK]: <LoaderIcon size="16" />,
  [OrderStatusSlug.CANCELED]: <CrossIcon />,
};

type TypeOfOperationProps = {
  type: OrderStatusSlug | OperationTypes;
};

export const TypeOfOperation: FC<TypeOfOperationProps> = ({ type }) => (
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger asChild>
        <div className={Variants({ type })}>
          <div>{typeOfIcons[type]}</div>
          <div className="font-inter text-p-ui-medium text-center text-16 font-medium leading-24 tracking-0 whitespace-nowrap">
            {type === OperationTypes.DEPOSIT || type === OperationTypes.CREDIT
              ? operationSlugTranslation[type]
              : statusSlugTranslation[type]}
          </div>
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <p>
          {type === OperationTypes.DEPOSIT || type === OperationTypes.CREDIT
            ? operationSlugTranslation[type]
            : statusSlugTranslation[type]}
        </p>
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
);
