/** @type {import('next').NextConfig} */
const ORIGEN_BACKEND = process.env.BACKEND_ORIGIN || "http://localhost:4000";

const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/uploads/:path*",
        destination: `${ORIGEN_BACKEND}/uploads/:path*`,
      },
    ];
  },
};

export default nextConfig;