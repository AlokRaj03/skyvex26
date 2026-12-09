import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: __dirname,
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
