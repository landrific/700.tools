/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
          {
            protocol: 'https',
            hostname: 'i.imgur.com',
          },
        ],
      },
      env: {
        
        GOOGLE_CLIENT_ID:"129091646595-20bk81aqb145a97nvq62tf5evsk2dg4i.apps.googleusercontent.com",
GOOGLE_CLIENT_SECRET:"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",
        NEXTAUTH_SECRET:'6IjIcFLYtcib5He0BxG+HqoVTgHzOgEHLdzn1ra15h0=',
      },
}

module.exports = nextConfig
