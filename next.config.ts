import type { NextConfig } from "next";
import { withOutstatic } from "outstatic/next-plugin";

const nextConfig: NextConfig = {
  transpilePackages: ["outstatic"],
};

export default withOutstatic(nextConfig);
