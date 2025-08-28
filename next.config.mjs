/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['@coinbase/onchainkit'],
  webpack: (config) => {
    config.externals.push('pino-pretty', 'lokijs', 'encoding');
    return config;
  },
};

export default nextConfig;
