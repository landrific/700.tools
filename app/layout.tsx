import './globals.css'
import { Inter } from 'next/font/google'

import Head
 from 'next/head'
const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: "700.tools - List and Grow Your Tools",
  description: 'desc',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <Head>
        
        <link rel="icon" href="/favicon.png" />
      </Head>

      <body className={inter.className}>{children}</body>
    </html>
  )
}
