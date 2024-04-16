
import './globals.css'
import { cn } from "@/lib/utils"
import { Metadata } from 'next';

import GlobalStyleProvider from "./providers/GlobalStyleProvider";
import ContextProvider from "./providers/ContextProvider";

import { ThemeProvider } from "@/components/theme-provider"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

import { Inter as FontSans } from "next/font/google"
// layout.tsx
import { Providers } from './providers'
import './index.css';


import { EdgeStoreProvider } from '@/lib/edgestore'
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/react';
import { CrispChat } from '@/components/crisp-chat';
import { SpeedInsights } from '@vercel/speed-insights/next';


export const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
})



export async function generateMetadata(): Promise<Metadata> {
  
  return {
    title: {
      template: '%s | 700.tools',
      default: '700.tools - List and Grow Your Tools',
    },
    description: "700.tools is a dynamic platform that empowers tool owners to effortlessly list their services, expand their reach, and maximize growth potential. Join our community of tool enthusiasts and enthusiasts alike, and experience the ultimate hub for tool sharing and discovery. Whether you're a professional offering your services or a user in need, 700.tools is your go-to destination for connecting and thriving in the world of tools.",
    metadataBase: new URL('https://700.tools'),
    alternates: {
      canonical: '/',
      
    },
    
    openGraph: {
    images: 'https://cdn.700.tools/feature.jpg',
  },
  keywords: "Services, Directories, Ai Directories, Ai Tools, Tools, Best Tools",
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
   
    <html lang="en">
      <head>
        <link rel="icon" type="image/x-icon" href="/favicon.png" />
        <Script defer src="https://eu.umami.is/script.js" data-website-id="b5dcdd29-0252-4c73-8daf-40d24187abe5" />
        <meta name="google-adsense-account" content="ca-pub-3766795673295637" />
        <Script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3766795673295637"
     crossOrigin="anonymous" />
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

<main className="mb-12">
    
          
            <ContextProvider>
            
            <EdgeStoreProvider>
            <Providers>{children}</Providers>
            </EdgeStoreProvider>
            
          </ContextProvider>
          
            </main>
            </div>
          
          <CrispChat />
          <SpeedInsights />
          <Analytics />
          <Footer />
        </ThemeProvider>
      
      </body>
    </html>
    
  );
}