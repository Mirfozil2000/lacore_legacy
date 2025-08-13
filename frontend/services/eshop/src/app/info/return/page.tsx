import { ButtonlikeLink } from "@lacore/components";
import { NextPage } from "next";

import { BlockLayout } from "@/layouts";

const ChooseReturn: NextPage = () => (
  <BlockLayout bg={"white"}>
    <h1 className=" text-xl sPhone:text-2xl bPhone:text-3xl sTablet:text-5xl font-extrabold text-[#372D28] mt-8 sPhone:mt-[40px] bPhone:mt-8 sTablet:mt-9 mb-6">
      Заявления на возврат
    </h1>
    <div className="flex gap-6 mb-12">
      <ButtonlikeLink className="h-max" href="/info/return/first">
        Заявление №1
      </ButtonlikeLink>
      <ButtonlikeLink className="h-max" href="/info/return/second">
        Заявление №2
      </ButtonlikeLink>
    </div>
  </BlockLayout>
);

export default ChooseReturn;
