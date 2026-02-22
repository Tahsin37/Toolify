/** @type {import('next').NextConfig} */
const nextConfig = {
    // Enable React strict mode for better development experience
    reactStrictMode: true,
    eslint: {
        ignoreDuringBuilds: true,
    },

    // Optimize images
    images: {
        formats: ['image/avif', 'image/webp'],
    },

    // Headers for security and caching
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    {
                        key: 'X-DNS-Prefetch-Control',
                        value: 'on'
                    },
                    {
                        key: 'X-Content-Type-Options',
                        value: 'nosniff'
                    },
                    {
                        key: 'X-Frame-Options',
                        value: 'SAMEORIGIN'
                    },
                    {
                        key: 'X-XSS-Protection',
                        value: '1; mode=block'
                    }
                ]
            }
        ];
    },

    // Redirect trailing slashes for SEO consistency
    trailingSlash: false,

    // Webpack configuration for PDF.js and large library handling
    webpack: (config, { isServer, webpack }) => {
        // Prevent pdf.js worker from being bundled (we serve it from /public)
        config.resolve.alias = {
            ...config.resolve.alias,
            'pdfjs-dist/build/pdf.worker.entry': false,
        };

        // Handle canvas for SSR (pdf-lib, pdfjs-dist use it)
        if (isServer) {
            config.externals = [...(config.externals || []), 'canvas'];
        }

        // Ensure .mjs files are handled correctly
        config.module.rules.push({
            test: /\.mjs$/,
            include: /node_modules/,
            type: 'javascript/auto',
        });

        return config;
    },

    // Experimental features for better performance
    experimental: {
        optimizePackageImports: ['@/lib/tools', '@/lib/core']
    }
};

module.exports = nextConfig;
