import { useState } from "react";

import { Input, InputProps } from "./index";
import { LoaderIcon, SearchIcon } from "../Icons";
import { PhoneFlagInput } from "../PhoneInput";

export default {
  title: "Input",
  component: Input,
  parameters: {
    controls: { expanded: true },
  },
};

export const WithIcons = (args: InputProps) => (
  <div className="w-[500px]">
    <Input {...args} />
  </div>
);

WithIcons.args = {
  label: "Заголовок",
  placeholder: "Поиск",
  left: <SearchIcon className={"mr-2"} />,
  right: <LoaderIcon />,
};

export const PhoneInput = () => {
  const [phoneNumber, setPhoneNumber] = useState("");

  return (
    <div className="w-[500px]">
      <PhoneFlagInput
        phoneNumber={phoneNumber}
        setPhoneNumber={setPhoneNumber}
      />
    </div>
  );
};
