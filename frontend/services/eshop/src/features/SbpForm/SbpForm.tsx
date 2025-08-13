import { FC } from "react";

import Image from "next/image";

import QR from "./images/qr code.png";

const instructions = [
  "Откройте приложение вашего банка и выберите функцию перевода через СБП",
  "Наведите камеру телефона на QR-код",
  "Проверьте данные платежа, включая получателя и сумму, затем подтвердите платёж",
];

interface SbpFormProps {}

export const SbpForm: FC<SbpFormProps> = () => (
  <>
    <h2 className="tracking-tighter font-semibold text-lg  sPhone:text-xl bPhone:text-2xl sTablet:text-3xl">
      Отсканируйте QR-код для оплаты
    </h2>
    <div className="flex justify-center my-3">
      <Image src={QR.src} alt="qr" width={264} height={264} quality={100} />
    </div>
    <h2 className="tracking-tighter font-medium sPhone:font-semibold text-base sPhone:text-lg bPhone:text-xl sTablet:text-2xl mb-3">
      Как отсканировать QR-код
    </h2>
    <ol>
      {instructions.map((point, id) => (
        <li key={point} className="text-[#372D28]">
          {id + 1}. {point}
        </li>
      ))}
    </ol>
  </>
);
