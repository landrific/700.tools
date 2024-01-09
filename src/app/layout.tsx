import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { cn } from "@/src/lib/utils"
import { getPageTitle } from './utils'
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from '@vercel/analytics/react';
import { CrispProvider } from '@/src/components/crisp-provider'
import GlobalStyleProvider from "./providers/GlobalStyleProvider";
import ContextProvider from "./providers/ContextProvider";
import {NextUIProvider} from "@nextui-org/react";
import { ThemeProvider } from "@/src/components/theme-provider"
import { Footer } from "@/src/components/footer"
import { Header } from "@/src/components/header"
import Head from 'next/head';
import { Inter as FontSans } from "next/font/google"
// layout.tsx
import { Providers } from './providers'

import "./style.css"

import { EdgeStoreProvider } from '@/src/lib/edgestore'
import { Suspense } from 'react';

import Script from 'next/script'

export const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
})



const metadata = {
  title: '700.tools - List and Grow Your Tools',
  description: "700.tools is a dynamic platform that empowers tool owners to effortlessly list their services, expand their reach, and maximize growth potential. Join our community of tool enthusiasts and enthusiasts alike, and experience the ultimate hub for tool sharing and discovery. Whether you're a professional offering your services or a user in need, 700.tools is your go-to destination for connecting and thriving in the world of tools.",
  image: 'https://cdn.700.tools/feature.jpg',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    
    <html lang="en">
      <head>
        <link rel="icon" type="image/x-icon" href="/favicon.png" />
        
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


<CrispProvider />
  <Script async src="https://eu.umami.is/script.js" data-website-id="b5dcdd29-0252-4c73-8daf-40d24187abe5"></Script>

      </head>

  
      
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased body",
          fontSans.variable
        )}
      >
        
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="mx-auto max-w-2xl-c" >
<Script async src="https://www.googletagmanager.com/gtag/js?id=AW-11394849231" />
        <script>
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-11394849231');
          `}
        </script>

            <Header />
            <main className="mb-12" style={{paddingTop: '10px'}}>
              
            <ContextProvider>
            <GlobalStyleProvider>
            <EdgeStoreProvider>
            <Providers>{children}</Providers>
            </EdgeStoreProvider>
            </GlobalStyleProvider>
          </ContextProvider>

        

              </main>
            <Footer />
            <Analytics />
          </div>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
    
  )
}
