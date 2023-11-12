import './globals.css'
import { Inter } from 'next/font/google'

import Head
 from 'next/head'
const inter = Inter({ subsets: ['latin'] })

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
      <Head>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter&display=swap"></link>
      <link rel="icon" href="/favicon.png" sizes="any" />
      </Head>

      <body className={inter.className}>{children}</body>
    </html>
  )
}
