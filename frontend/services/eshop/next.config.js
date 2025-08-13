/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/catalog",
        destination: "/catalog/cleansing", // LINKS.CLEAN
        permanent: true,
      },
    ];
  },
  env: {
    MODULBANK_MERCHANT: process.env.MODULBANK_MERCHANT,
    MODULBANK_SECRET_KEY: process.env.MODULBANK_SECRET_KEY,
  },
};

module.exports = nextConfig;
