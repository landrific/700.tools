import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { cn } from "@/lib/utils"
import { ThemeProvider } from "@/components/theme-provider"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

import { Inter as FontSans } from "next/font/google"


import "./style.css"

export const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata2: Metadata = {
  title: '700.tools - List and Grow Your Tools',
  description: '700.tools is a platform that allows users to list their tools, reach more customers, and grow their tools.',
  icons: "/favicon.png",
  
}

interface RootLayoutProps {
  children: React.ReactNode
}

const metadata = {
  title: '700.tools - List and Grow Your Tools',
  description: '700.tools is a platform that allows users to list their tools, reach more customers, and grow their tools.',
  image: '/feature.jpg',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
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
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          fontSans.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="px-4 mx-auto max-w-2xl-c" >
            <Header />
            <main className="mb-12" style={{paddingTop: '10px'}}>{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
