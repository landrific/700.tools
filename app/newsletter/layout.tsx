import './globals.css'
import { Inter } from 'next/font/google'

import Head
 from 'next/head'
const inter = Inter({ subsets: ['latin'] })
import { Analytics } from '@vercel/analytics/react';
import Script from 'next/script';
import { Suspense } from 'react';


export const metadata = {
  title: "700.tools - List and Grow Your Tools",
  description: 'Elevate your tech journey with cutting-edge tools. Showcase, discover, and connect.',
  image: 'https://cdn.700.tools/feature.jpg',
}


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Suspense>
    <html lang="en">
      <head>
       
      <Script async src="https://analytics.eu.umami.is/script.js" data-website-id="b5dcdd29-0252-4c73-8daf-40d24187abe5" />
      
      <link rel="icon" type="image/x-icon" href="/favicon.png" sizes="any" />

      <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <meta property="og:title" content={metadata.title} />
        <meta property="og:description" content={metadata.description} />
        <meta property="og:image" content={metadata.image} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metadata.title} />
        <meta name="twitter:description" content={metadata.description} />
        <meta name="twitter:image" content={metadata.image} />
        
      
      </head>

      <body className={inter.className}>{children}
      
      <Analytics />
      </body>

      
    </html>
    </Suspense>
  )
}
