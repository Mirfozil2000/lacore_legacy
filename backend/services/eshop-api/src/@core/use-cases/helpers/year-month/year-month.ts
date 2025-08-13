import { Injectable } from "@nestjs/common";

@Injectable()
export class YearMonth {
  public yearMonthSeparately(yearMonth: number) {
    const year = +String(yearMonth).slice(0, 4);
    const month = +String(yearMonth).slice(5, 6);
    return { year, month };
  }

  public now() {
    const d = new Date();
    const year = d.getUTCFullYear();
    const month = d.getMonth() + 1; // 1 - январь
    const yearMonth = String(year) + (month < 10 ? "0" + month : month);
    return +yearMonth;
  }

  public nextPrevDate(props: {
    nextMonth?: boolean;
    prevMonth?: boolean;
    nextYear?: boolean;
    prevYear?: boolean;
  }) {
    const d = new Date();
    const year =
      d.getUTCFullYear() + (props.nextYear ? 1 : props.prevYear ? -1 : 0);
    const month =
      d.getMonth() + (props.nextMonth ? 2 : props.prevMonth ? 0 : 1);
    const yearMonth = String(year) + (month < 10 ? "0" + month : month);
    return +yearMonth;
  }

  public range(props: {
    // 1 - январь
    fromYearMonth: number;
    toYearMonth: number;
  }) {
    const { fromYearMonth, toYearMonth } = props;
    if (fromYearMonth === toYearMonth) return [fromYearMonth];
    const from = {
      year: +String(fromYearMonth).slice(0, 4),
      month: +String(fromYearMonth).slice(4, 6),
    };

    const to = {
      year: +String(toYearMonth).slice(0, 4),
      month: +String(toYearMonth).slice(4, 6),
    };
    const finishedFirstYearMonthsRange = [];
    const remainingFromMonths = 12 - from.month;
    for (let m1 = 0; m1 < remainingFromMonths + 1; m1++) {
      const newMonth = from.month + m1;
      finishedFirstYearMonthsRange.push(
        Number(String(from.year) + (newMonth < 10 ? "0" + newMonth : newMonth))
      );
    }

    const fullYearsBetweenFromTo = [];
    const fullYearsBetweenThem = to.year - from.year - 1;
    for (let y = 0; y < fullYearsBetweenThem; y++) {
      const newYear = from.year + y + 1;
      for (let m = 0; m < 12; m++) {
        const newMonth = m + 1;
        fullYearsBetweenFromTo.push(
          Number(String(newYear) + (newMonth < 10 ? "0" + newMonth : newMonth))
        );
      }
    }

    const finishedLastYearMonthsRange = [];
    for (let m2 = 0; m2 < to.month; m2++) {
      const newMonth = m2 + 1;
      finishedLastYearMonthsRange.push(
        Number(String(to.year) + (newMonth < 10 ? "0" + newMonth : newMonth))
      );
    }
    return [
      ...finishedFirstYearMonthsRange,
      ...fullYearsBetweenFromTo,
      ...finishedLastYearMonthsRange,
    ];
  }
}
