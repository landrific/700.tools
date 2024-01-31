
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

import "./style.css"

import { EdgeStoreProvider } from '@/lib/edgestore'



export const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
})


export async function generateMetadata(): Promise<Metadata> {
  
  return {
    title: {
      template: '%s | 700.tools',
      default: '700.tools - List and Grow Your tools',
    },
    description: "700.tools is a dynamic platform that empowers tool owners to effortlessly list their services, expand their reach, and maximize growth potential. Join our community of tool enthusiasts and enthusiasts alike, and experience the ultimate hub for tool sharing and discovery. Whether you're a professional offering your services or a user in need, 700.tools is your go-to destination for connecting and thriving in the world of tools.",
  
    metadataBase: new URL('https://m.700.tools'),
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/en-US',
      
    },
  },

    openGraph: {
    images: 'https://cdn.700.tools/feature.jpg',
  },
  keywords: "Services, Directories, Ai Directories, Ai tools, tools, Best tools",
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
      
      </body>
    </html>
    
  )
}
