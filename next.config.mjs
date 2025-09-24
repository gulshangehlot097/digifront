/** @type {import('next').NextConfig} */
const nextConfig = {
 
  reactStrictMode: false,
  productionBrowserSourceMaps: false,


    images: {
    domains: ["api.digibima.com", "digibima.com", "cdn.digibima.com"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.digibima.com",
        pathname: "/**",
      },
    ],
  },
  async rewrites() {
    return [
      {
        
        source: "/api/:path*",
        destination: "https://api.digibima.com/api/:path*", // note /api here
      },
    ];
  },
};

export default nextConfig;
