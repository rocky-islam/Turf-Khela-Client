const serverUrl = process.env.SERVER_URL || 'http://localhost:5001';

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    rules: {
      '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' },
    },
  },
  // The browser only ever talks to this site. Next.js passes /api calls on to Express,
  // so the login cookie belongs to our own domain and is not blocked as "third-party".
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${serverUrl}/api/:path*` }];
  },
};

export default nextConfig;
