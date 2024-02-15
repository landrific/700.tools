import prisma from "@/lib/prisma";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth";
import ToolID from "./tool";
import Error from "./404";
import RootLayout from "../layout";
import Head from "next/head";
import ADS from "./ads";
import '../index.css';
import type { Metadata, ResolvingMetadata } from 'next'

type Props = {
  params: { id: string }
  
}
export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  // read route params
  const id = params.id
 
  // fetch data
  const product = await prisma.tools.findUnique({
    where: {
        toolUrl: params.id,
    }
  })


  return {
    title: product?.toolName,
    description: product?.slogan || product?.description,

    metadataBase: new URL('https://700.tools/'),
    alternates: {
      canonical: '/'+product?.toolUrl ,
      
    },
    
    openGraph: {
      images: product?.imageURL,
    },
  }
}
export default async function checkSubscription({ params }: Props) {

  const session = await getServerSession(authOptions);

  const user = session?.user || {};

  const tool = await prisma.tools.findUnique({
    where: {
      toolUrl: params.id,
      
      paidTo: {
        gt: new Date(),
      }
    },
  });

  

  const ads = await prisma.tools.findMany({
    where: {
      isPromoted: true,

      endsPromoted: {
        gt: new Date(),
      }
    },
  });
  

  if (tool && tool.isAccepted) {
    await prisma.tools.update({
      where: {toolUrl: params.id},

      data: {
        
        views: (tool.views ?? 0) + 1,
      }
    }),
    await prisma.analytics.create({
      data: {
        Owner: tool?.Owner,
        toolUrl: params.id,
        views: 1,
      }
    })
  } 



  return (
    <>
   
    {tool ? (
      <div className="product">
 <ToolID user={user} tool={tool} ads={ads} />
</div>


    ) : (
      <Error />
    )
  }

{user.email === "digi.vcc@gmail.com" && (
  <ADS ads={ads} />
)}

    </>
   
  )
}
