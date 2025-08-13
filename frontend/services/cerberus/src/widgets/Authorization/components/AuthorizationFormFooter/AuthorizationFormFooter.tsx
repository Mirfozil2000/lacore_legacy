import { FC } from "react";

import { Button } from "@lacore/components";
import Link from "next/link";

import { LINKS } from "@/entities/routing";

type AuthorizationFormFooterProps = {
  submitDisabled?: boolean;
};

export const AuthorizationFormFooter: FC<AuthorizationFormFooterProps> = ({
  submitDisabled,
}) => (
  <div className="flex justify-between items-center">
    <Link className="flex items-center" href={LINKS.LOGIN + LINKS.RESTORE}>
      Забыли пароль?
    </Link>
    <Button disabled={submitDisabled} type={"submit"}>
      Войти
    </Button>
  </div>
);
