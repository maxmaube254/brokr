/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  async redirects() {
    return [
      { source: "/best-brokers-one", destination: "/brokers", permanent: true },
      { source: "/best-brokers-two", destination: "/brokers", permanent: true },
      { source: "/blog", destination: "/education", permanent: true },
      { source: "/blog/:slug", destination: "/education", permanent: true },
      { source: "/find-my-broker", destination: "/find-my-match", permanent: true },
      { source: "/my-first-stock-trade", destination: "/education", permanent: true },
      { source: "/my-first-stock-trade-guide", destination: "/education", permanent: true },
      { source: "/asset-compass", destination: "/education", permanent: true },
      { source: "/sign-in", destination: "/", permanent: false },
      { source: "/sign-up", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
