import { Button, ButtonProps } from "./Button";
import { UserIcon } from "../Icons";
import React from "react";

export default {
  title: "Button",
  component: Button,
  parameters: {
    controls: { expanded: true },
  },
};

export const Base = (args: ButtonProps) => <Button {...args} />;
Base.args = { children: "hello" };

export const ButtonIcon = (args: ButtonProps) => <Button {...args} />;
ButtonIcon.args = { children: <UserIcon />, size: "icon" };

export const ButtonTwoIcon = (args: ButtonProps) => <Button {...args} />;
ButtonTwoIcon.args = {
  children: "hello",
  rightIcon: <UserIcon className="ml-2" />,
  leftIcon: <UserIcon className="mr-2" />,
  disabled: true,
};
