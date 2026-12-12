import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  turbopack: {
    root: __dirname,
  },
  async headers() {
    return [
      {
        source: "/:dir(hero|mission|assets|figma)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: false },
      { source: "/partners/index.html", destination: "/partners", permanent: false },
      { source: "/judges-and-mentors/index.html", destination: "/judges-and-mentors", permanent: false },
      { source: "/core-team/index.html", destination: "/core-team", permanent: false },
    ];
  },
};

export default nextConfig;
