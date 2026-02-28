/** @type {import('next').NextConfig} */
const nextConfig = {
    eslint: {
        // Allow production builds to succeed even with ESLint errors (hackathon mode)
        ignoreDuringBuilds: true,
    },
    webpack: (config) => {
        // Fix pino-pretty warning from WalletConnect
        config.resolve.fallback = { ...config.resolve.fallback, "pino-pretty": false };
        // Externalize node-only modules that WalletConnect tries to import
        config.externals.push("pino-pretty", "lokijs", "encoding");
        return config;
    },
};

export default nextConfig;
