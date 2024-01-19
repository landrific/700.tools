/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
      remotePatterns: [
        {
          protocol: "https",
          hostname: "files.edgestore.dev",
        },
        {
          protocol: "https",
          hostname: "lh3.googleusercontent.com",
        },
        {
          protocol: "https",
          hostname: "cdn.700.tools",
        },
       
        
        
      ],
       
      },
      
}

module.exports = nextConfig
