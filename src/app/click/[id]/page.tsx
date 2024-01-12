import prisma from "@/src/lib/prisma";

import Error from "../../[id]/404";

import { Metadata } from "next";
import { redirect } from 'next/navigation';


export const metadata: Metadata = {
  title: 'Newsletter', 
  description: 'Newsletter Page for users',
  openGraph: {
    images: '/feature.jpg',
  },

};

export default async function Click({ params }: { params: { id: any } }) {


  const mytool = await prisma.tools.findUnique({
    where: {
      toolUrl: params.id,
    },
  });


  try {
    if (mytool && mytool.website) {
      const tool = await prisma.tools.update({
        where: {toolUrl: params.id},
  
        data: {
          
          Clicks: (mytool.Clicks ?? 0) +1,
          views: (mytool.views ?? 0) + 1,
        }
      })
      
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

    if (mytool && mytool.website) {
    const url = mytool?.website;
    redirect("https://" + url +"?ref=700.tools");
    }

  }
  



  return (
    <div className="w-full">

    </div>
  
  )
}
