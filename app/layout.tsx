import './globals.css'
import { Inter } from 'next/font/google'

import Head
 from 'next/head'
const inter = Inter({ subsets: ['latin'] })
import { Analytics } from '@vercel/analytics/react';


export const metadata = {
  title: "700.tools - List and Grow Your Tools",
  description: 'Elevate your tech journey with cutting-edge tools. Showcase, discover, and connect.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
      <script async src="https://analytics.eu.umami.is/script.js" data-website-id="b5dcdd29-0252-4c73-8daf-40d24187abe5"></script>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter&display=swap"></link>
      <link rel="icon" href="/favicon.png" sizes="any" />
      </head>

      <body className={inter.className}>{children}
      
      <Analytics />
      </body>

      
    </html>
  )
}
