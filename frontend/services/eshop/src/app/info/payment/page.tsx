import { NextPage } from "next";

const Payment: NextPage = () => (
  <iframe
    className="w-full h-[calc(100vh-90px)] absolute top-[90px] left-0 bg-white z-[100] pb-6 pl-6"
    src="/docs/by-card-payment.html"
  />
);

export default Payment;
