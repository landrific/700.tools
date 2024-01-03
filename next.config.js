const nextConfig = {
  images: {
    // Remote image patterns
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
        hostname: "res.cloudinary.com",
      },
      // Add more remote patterns if needed
    ],
  },
  // Add more configuration options as needed
};

module.exports = nextConfig;
