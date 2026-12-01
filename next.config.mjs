import { createRequire } from 'module';

const require = createRequire(import.meta.url);

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'aceternity.com',
          port: '',
          pathname: '/images/products/thumbnails/**',
        },
      ],
    },
  };
  
  export default nextConfig;
