import { Metadata } from "next";
import { Nunito } from "next/font/google";

import prisma from "@/src/lib/prisma";
import "./globals.css";
import Sidebar from "./Components/Sidebar/Sidebar";
import GlobalStyleProvider from "./providers/GlobalStyleProvider";
import ContextProvider from "./providers/ContextProvider";
import NextTopLoader from "nextjs-toploader";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/auth";

import { isAdm } from '@/src/lib/register';


import { redirect } from 'next/navigation';



const nunito = Nunito({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "700.tools Admins",
  description: "dashboard of admins 700.tools",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/");
}

  const user = session?.user || {};

  
  const adm = await isAdm();
  
  let isADMIN: boolean;

  if (adm === 'ADMIN') {
    isADMIN = true;
  } else {
    isADMIN = false;
  }
  
  if (!isADMIN) {
    redirect("/");
}


const Allcounts = await prisma.tools.count();
const accep = await prisma.tools.count({
  where: {
    isAccepted: true,
    
  },
});

const pend = await prisma.tools.count({
  where: {
    isAccepted: false,
    isRejected: false,
  },
});

const rejec = await prisma.tools.count({
  where: {
    isRejected: true,
    isAccepted: {
      not: true,
    },
  },
});

  return (
   
      <html lang="en">
        <head>
        <meta charSet="UTF-8">
        </meta>
          <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css"
            integrity="sha512-z3gLpd7yknf1YoNbCzqRKc4qyor8gaKU1qmn+CShxbuBusANI9QpRohGBreCFkKxLhei6S9CQXFEbbKuqLg0DA=="
            crossOrigin="anonymous"
            referrerPolicy="no-referrer"
          />
        </head>
        <body className={nunito.className}>
          <NextTopLoader
            height={2}
            color="#27AE60"
            easing="cubic-bezier(0.53,0.21,0,1)"
          />
          <ContextProvider>
            <GlobalStyleProvider>
            <Sidebar email={user.email} all={Allcounts} accepted={accep} pending={pend} rejected={rejec} />
              <div className="w-full">{children}</div>
            </GlobalStyleProvider>
          </ContextProvider>
        </body>
      </html>
    
  );
}
