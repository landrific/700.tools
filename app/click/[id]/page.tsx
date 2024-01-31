import prisma from "@/lib/prisma";

import Error from "../../[id]/404";

import { Metadata } from "next";
import { redirect } from 'next/navigation';



export async function generateMetadata(): Promise<Metadata> {
  
  return {
    title: 'Newsletter', 
    description: 'Newsletter Page for users',
  openGraph: {
    images: 'https://cdn.700.tools/feature.jpg',
  },
  keywords: "Services, Directories, Ai Directories, Ai Tools, Tools, Best Tools",
  }
}

export default async function checkSubscription({ params }: { params: { id: any } }) {


  const tool = await prisma.tools.findUnique({
    where: {
      toolUrl: params.id,
    },
  });


  try {
    if (tool && tool.website) {
      await prisma.tools.update({
        where: {toolUrl: params.id},
  
        data: {
          
          Clicks: (tool.Clicks ?? 0) +1,
          views: (tool.views ?? 0) + 1,
        }
      }),
      await prisma.analytics.create({
        data: {
          Owner: tool?.Owner,
          toolUrl: params.id,
          views: 1,
          Clicks: 1,
        }
      })
  
    
    }  else {
      return <Error />
    }
  } catch {

  } finally {

    if (tool && tool.website) {
    const url = tool?.website;
    redirect("https://" + url +"/?ref=700.tools");
    }

  }
  



  return (
    <div className="w-full">

    </div>
  
  )
}
