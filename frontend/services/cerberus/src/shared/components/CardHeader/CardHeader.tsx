import { FC, PropsWithChildren } from "react";

type CardHeaderProps = {
    title: string;
    desc?: string;
};

export const CardHeader: FC<PropsWithChildren<CardHeaderProps>> = ({ title, desc, children }) => (
    <div className="flex flex-col items-center gap-y-2 mb-4">
        <h2 className="font-semibold text-xl">{title}</h2>
        {desc && <p className="text-sm text-center">{desc}</p>}
        { children }
    </div>
);
