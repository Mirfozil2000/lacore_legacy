import { FC } from "react";

import { Button } from "@lacore/components";

type RegistrationControlsProps = {
    prev: () => void;
};

export const RegistrationControls: FC<RegistrationControlsProps> = ({
    prev,
}) => (
    <div className="flex justify-between items-center">
        <Button variant="outline" type="button" onClick={prev}>
            Назад
        </Button>
        <Button variant="outline" type="submit">
            Далее
        </Button>
    </div>
);
