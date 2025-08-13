import { NextPage } from "next";

const CompanyInfo: NextPage = () => (
  <iframe
    className="w-full h-[calc(100vh-90px)] absolute top-[90px] left-0 bg-white z-[100] pb-6 pl-6"
    src="/docs/company-information.pdf"
  />
);

export default CompanyInfo;
