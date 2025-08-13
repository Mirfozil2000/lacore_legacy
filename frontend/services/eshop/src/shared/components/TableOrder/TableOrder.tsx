import { Order } from "@/entities/order";
import { cn } from "@/shared/utils";

import { TableRow } from "./components";
import { Skeleton } from "../Skeleton";

interface TableProps {
  data: Order[] | null;
  headers: string[];
  loading: boolean;
}

export function TableOrder({ data, headers, loading }: TableProps) {
  return (
    <div className="w-full bg-white">
      <div className="max-mbTablet:overflow-x-scroll">
        <div
          className={cn(
            `grid bg-primary rounded-[28px] mb-3 text-center min-w-[800px] px-3 min-h-[72px] box-border`,
            "grid-cols-[repeat(" +
              String(headers.length + 1) +
              ",_minmax(0,_1fr))]"
          )}
        >
          {headers.map((header, indexCol) => (
            <div
              key={indexCol}
              className={`text-large text-[18px] font-semibold leading-28  items-center grid-cols-4 flex justify-center first:col-span-2 px-6 whitespace-nowrap`}
            >
              {header}
            </div>
          ))}
        </div>
        <div
          className={`grid grid-rows-${data?.length} gap-y-[12px] text-center`}
        >
          {loading && !Array.isArray(data) ? (
            Array.from({ length: 10 }).map((elem, index) => (
              <Skeleton
                className="grid  grid-cols-[repeat(5,_minmax(0,_1fr))] min-w-[800px] h-[72px] rounded-[28px] px-3 py-3"
                key={index}
              />
            ))
          ) : !data?.length && Array.isArray(data) ? (
            <div className="h-[500px] flex justify-center items-center gap-6 flex-col">
              <div className="flex gap-3 flex-col w-[50%]">
                <h4 className="font-manrope text-[20px] font-semibold leading-[28px] tracking-tight text-center">
                  История операций отсутствует
                </h4>
                <p className="font-manrope text-16 font-normal leading-24 tracking-normal text-center">
                  Здесь отображается ваша история закозов. На данный момент
                  список пуст. Не беспокойтесь, просто продолжайте исследовать
                  наш ассортимент, и новые заказы автоматически появятся здесь!
                </p>
              </div>
            </div>
          ) : (
            data?.map((elem, indexRow) => (
              <TableRow key={indexRow} orderDetails={elem} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
