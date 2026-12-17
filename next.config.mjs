const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  compress: true,
  poweredByHeader: false,
  output: process.env.STATIC_EXPORT === 'true' ? 'export' : undefined,
  basePath: process.env.BASE_PATH || '',
  trailingSlash: true,
  ...(process.env.STATIC_EXPORT !== 'true' ? {
    skipTrailingSlashRedirect: true,
    async rewrites() {
      const wpBlogOrigin = (process.env.WP_BLOG_ORIGIN || 'https://wp.techinvention.com').replace(/\/$/, '');
      return {
        beforeFiles: [
          {
            source: '/blog',
            destination: `${wpBlogOrigin}/blog/`,
            basePath: false,
          },
          {
            source: '/blog/',
            destination: `${wpBlogOrigin}/blog/`,
            basePath: false,
          },
          {
            source: '/blog/:path*/',
            destination: `${wpBlogOrigin}/blog/:path*/`,
            basePath: false,
          },
          {
            source: '/blog/:path*',
            destination: `${wpBlogOrigin}/blog/:path*`,
            basePath: false,
          },
        ],
      };
    },
  } : {}),
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error'] } : false,
  },
  experimental: {
    optimizePackageImports: [
      'lucide-react',
      '@tabler/icons-react',
      'framer-motion',
      'gsap',
      '@studio-freight/lenis',
      'clsx',
      'tailwind-merge',
      'dotted-map'
    ],
  },
  ...(process.env.NODE_ENV === 'production' && process.env.STATIC_EXPORT !== 'true' ? {
    async headers() {
      return [
        {
          source: '/_next/static/:path*',
          headers: [
            {
              key: 'Cache-Control',
              value: 'public, max-age=31536000, immutable',
            },
          ],
        },
      ];
    },
  } : {}),
  // Disable next/image static import handling to prevent conflicts with Vite-style imports
  images: {
    disableStaticImages: true,
    unoptimized: true,
  },
  env: {
    BASE_PATH: process.env.BASE_PATH || '',
  },
  webpack: (config) => {
    // Add rule to handle image imports like Vite does (returns string URL)
    config.module.rules.push({
      test: /\.(png|jpe?g|gif|svg|webp|avif)$/i,
      type: 'asset/resource',
      generator: {
        filename: 'static/media/[name].[hash][ext]'
      }
    });

    // Handle mp4/video imports if any
    config.module.rules.push({
      test: /\.(mp4|webm|ogg|mp3|wav|flac|aac)$/i,
      type: 'asset/resource',
      generator: {
        filename: 'static/media/[name].[hash][ext]'
      }
    });

    return config;
  },

  // Only redirect from root '/' to '/techinvention/' in development
  ...(process.env.NODE_ENV === 'development' ? {
    async redirects() {
      return [
        {
          source: '/',
          destination: '/techinvention/',
          basePath: false,
          permanent: false,
        },
        {
          source: '/favicon.ico',
          destination: '/techinvention/favicon.ico',
          basePath: false,
          permanent: false,
        },
      ];
    }
  } : {})
};

export default nextConfig;
