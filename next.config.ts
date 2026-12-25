import type { NextConfig } from "next";

// For a project site (https://<owner>.github.io/<repo>/) set NEXT_PUBLIC_BASE_PATH=/<repo>.
// For an organization/user site (https://<owner>.github.io/) leave it empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
