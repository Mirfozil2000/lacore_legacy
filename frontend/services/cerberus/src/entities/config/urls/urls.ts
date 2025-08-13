export const DEV_URLS = {
  cerber: {
    front: "http://localhost:" + process.env.NEXT_PUBLIC_PORT,
    frontback: "http://localhost:" + process.env.NEXT_PUBLIC_PORT + "/api",
    backend: "http://localhost:8000",
  },
  eshop: {
    front: "http://localhost:4000",
    frontback: "http://localhost:4000/api",
    backend: "http://localhost:8010",
  },
};

export const PRODUCTION_URLS = {
  cerber: {
    front: "https://account.lacore.one",
    frontback: "https://account.lacore.one/api",
    backend: "http://lacore-api.ru-central1.internal/cerber",
  },
  eshop: {
    front: "https://lacore.one",
    frontback: "https://lacore.one/api",
    backend: "http://lacore-api.ru-central1.internal/eshop",
  },
};
