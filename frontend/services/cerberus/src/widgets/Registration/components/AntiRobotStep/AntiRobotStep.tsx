import { useCallback, useEffect, useMemo } from "react";

import { Button } from "@lacore/components";
import { useUnit } from "effector-react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

import {
  $isDataLoading,
  $wasError,
  getClientRecaptchaToken,
} from "@/features/AntiRobot";
import { CardHeader, Spinner } from "@/shared/components";

export const AntiRobotStep = () => {
  const { executeRecaptcha } = useGoogleReCaptcha();

  const [isLoading, wasError] = useUnit([$isDataLoading, $wasError]);

  useEffect(() => {
    getClientRecaptchaToken(executeRecaptcha);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isSuccess = useMemo(
    () => !isLoading && !wasError,
    [isLoading, wasError]
  );

  const onRetryClick = useCallback(() => {
    getClientRecaptchaToken(executeRecaptcha);
  }, [executeRecaptcha]);

  return (
    <div className="flex flex-col space-y-1.5 mb-4">
      <CardHeader title="Я не робот" desc="Проверяем, что вы не робот..." />
      <div className="flex flex-col justify-center items-center mb-4">
        <div className="pt-2 flex flex-col justify-center items-center">
          {isLoading && (
            <>
              <span className="mb-4 flex">Идет проверка</span>
              <Spinner />
            </>
          )}
          {!isLoading && wasError && (
            <Button variant="default" onClick={onRetryClick}>
              Пройти проверку еще раз
            </Button>
          )}
          {isSuccess && <span className="flex">Проверка пройдена!</span>}
        </div>
      </div>
    </div>
  );
};
