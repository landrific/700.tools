const { withContentlayer } = require("next-contentlayer")

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  experimental: {
    appDir: true,
    
  },
  apiRoutes: {
    upload: "/api/upload",
  },
  
}

module.exports = withContentlayer(nextConfig)