import { FC } from "react";

export const Footer: FC = () => (
    <footer className="pb-4 w-[340px] text-xs">
        <div className="flex justify-around mb-[4px]">
            <p className="p-[8px] px-[8px]" >Конфиденциальность</p>
            <p className="p-[8px] px-[8px]" >Условия</p>
            <p className="p-[8px] px-[8px]" >Русский</p>
        </div>
        <div >
            <p className="text-center">
                Внимание, авторизуясь, вы принимаете <span className="font-bold underline">условия использования сервиса</span>
            </p>
        </div>
    </footer>
);

