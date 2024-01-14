
import './globals.css'
import { cn } from "@/lib/utils"
import { Metadata } from 'next';
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from '@vercel/analytics/react';
import GlobalStyleProvider from "./providers/GlobalStyleProvider";
import ContextProvider from "./providers/ContextProvider";
import { CrispProvider } from '@/src/components/crisp-provider'
import { ThemeProvider } from "@/components/theme-provider"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

import { Inter as FontSans } from "next/font/google"
// layout.tsx
import { Providers } from './providers'

import "./style.css"

import { EdgeStoreProvider } from '@/lib/edgestore'
import Script from 'next/script'


export const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
})


export const metadata: Metadata = {
  title: {
    template: '%s | 700.tools',
    default: '700.tools - List and Grow Your Tools',
  },
  description: "700.tools is a dynamic platform that empowers tool owners to effortlessly list their services, expand their reach, and maximize growth potential. Join our community of tool enthusiasts and enthusiasts alike, and experience the ultimate hub for tool sharing and discovery. Whether you're a professional offering your services or a user in need, 700.tools is your go-to destination for connecting and thriving in the world of tools.",
  openGraph: {
    images: 'https://cdn.700.tools/feature.jpg',
  },
  twitter: {
    images: 'https://cdn.700.tools/feature.jpg',
  },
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
        
       
<CrispProvider />
  <Script async src="https://eu.umami.is/script.js" data-website-id="b5dcdd29-0252-4c73-8daf-40d24187abe5"></Script>

  <Script async src="https://www.googletagmanager.com/gtag/js?id=AW-11394849231" />
    <script>
      {`
        window.dataLayer = window.dataLayer || [];
        function gtag() {
          window.dataLayer.push(arguments);
        }
        gtag('js', new Date());
        gtag('config', 'AW-11394849231');
      `}
    </script>

      </head>

  
      
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased body",
          fontSans.variable
        )}
      >
        
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <div className="mx-auto max-w-2xl-c" >

            <main className="mb-12" style={{paddingTop: '10px'}}>
              
            <ContextProvider>
            <GlobalStyleProvider>
            <EdgeStoreProvider>
            <Providers>{children}</Providers>
            </EdgeStoreProvider>
            </GlobalStyleProvider>
          </ContextProvider>

        

              </main>
           
            
          </div>
          <Footer />
        </ThemeProvider>
      <Analytics />
        <SpeedInsights />
      </body>
    </html>
    
  )
}
