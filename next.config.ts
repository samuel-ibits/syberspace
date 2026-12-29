import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["three"],
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      { source: "/services/ai-automation-services", destination: "/services/ai-automation", permanent: true },
      { source: "/services/ai-chatbots-for-websites", destination: "/services/ai-automation", permanent: true },
      { source: "/services/web-scraping-services", destination: "/services/ai-automation", permanent: true },
      { source: "/services/data-cleaning-services", destination: "/services/ai-automation", permanent: true },
      { source: "/services/data-analysis-dashboards", destination: "/services/ai-automation", permanent: true },
      { source: "/services/ai-consulting-services", destination: "/services/ai-automation", permanent: true },
    ];
  },
};

export default nextConfig;
