/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/profile-resume-marcus",
  assetPrefix: "/profile-resume-marcus",
  transpilePackages: ["three"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
