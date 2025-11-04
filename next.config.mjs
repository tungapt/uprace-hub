/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // Use webpack instead of turbopack for xlsx compatibility
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        crypto: false,
      };
    }
    return config;
  },
  // Add empty turbopack config to silence the warning
  turbopack: {},
};

export default nextConfig;
