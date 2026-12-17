import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Component source is read from disk at build time to render the "Code" tab.
  outputFileTracingIncludes: {
    "/components/[slug]": ["./registry/**/*"],
  },
};

export default nextConfig;
