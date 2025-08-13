import { Slide } from "@/shared/components/ItemsCarouselSliderCard";

export enum Urls {
  firstUrl = "1 url",
  secondUrl = "2 url",
  thiirdUrl = "3 url",
  foruthUrl = "4 url",
  fifthUrl = "5 url",
}

export const order = [
  Urls.firstUrl,
  Urls.secondUrl,
  Urls.thiirdUrl,
  Urls.foruthUrl,
  Urls.fifthUrl,
];

const bgImg = "/mainPage/Background Image.png";
const productImg = "/mainPage/Product Image.png";

export const slides: Slide[] = [
  {
    itemImage: productImg,
    bgImage: bgImg,
    title: "Омолаживающая пенка с Syn-Ake трипептидом",
    description:
      "Открой секрет молодости кожи с помощью синтетического пептида Syn-Ake. Пенка для умывания, разглаживающая морщины и повышающая упругость кожи. Омолаживающий уход, который работает на всех уровнях!",
    url: "1 url",
  },
  {
    itemImage: productImg,
    bgImage: bgImg,
    title: "Омолаживающая пенка с Syn-Ake трипептидом",
    description:
      "Открой секрет молодости кожи с помощью синтетического пептида Syn-Ake. Пенка для умывания, разглаживающая морщины и повышающая упругость кожи. Омолаживающий уход, который работает на всех уровнях!",
    url: "2 url",
  },
  {
    itemImage: productImg,
    bgImage: bgImg,
    title: "Омолаживающая пенка с Syn-Ake трипептидом",
    description:
      "Открой секрет молодости кожи с помощью синтетического пептида Syn-Ake. Пенка для умывания, разглаживающая морщины и повышающая упругость кожи. Омолаживающий уход, который работает на всех уровнях!",
    url: "3 url",
  },
  {
    itemImage: productImg,
    bgImage: bgImg,
    title: "Омолаживающая пенка с Syn-Ake трипептидом",
    description:
      "Открой секрет молодости кожи с помощью синтетического пептида Syn-Ake. Пенка для умывания, разглаживающая морщины и повышающая упругость кожи. Омолаживающий уход, который работает на всех уровнях!",
    url: "4 url",
  },
  {
    itemImage: productImg,
    bgImage: bgImg,
    title: "Омолаживающая пенка с Syn-Ake трипептидом",
    description:
      "Открой секрет молодости кожи с помощью синтетического пептида Syn-Ake. Пенка для умывания, разглаживающая морщины и повышающая упругость кожи. Омолаживающий уход, который работает на всех уровнях!",
    url: "5 url",
  },
];
