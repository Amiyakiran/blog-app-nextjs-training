import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output:"export",// enable static html export
  trailingSlash:true,//optional :add / to all paths 
  images: {
    unoptimized: true, // required for static export since Image Optimization API won't work
    domains: [
      "api.englishstudio.in", // allow your blog API images
      "your-cdn-domain.com", // add any other image hosts
    ],
  },
};

export default nextConfig;
