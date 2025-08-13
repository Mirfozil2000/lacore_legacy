import { FC } from "react";

import { Button, MinusIcon, PlusIcon } from "@lacore/components";

type ItemCountChangerProps = {
  count: number;
  increase: () => void;
  decrease: () => void;
  decreaseDisabled?: boolean;
};

export const ItemCountChanger: FC<ItemCountChangerProps> = ({
  count,
  increase,
  decrease,
  decreaseDisabled,
}) => (
  <>
    <Button
      size={"icon"}
      variant={"outline"}
      onClick={decrease}
      disabled={decreaseDisabled}
    >
      <MinusIcon />
    </Button>
    <div className="w-10 flex justify-center items-center text-base font-medium">
      {count}
    </div>
    <Button size={"icon"} onClick={increase}>
      <PlusIcon />
    </Button>
  </>
);
