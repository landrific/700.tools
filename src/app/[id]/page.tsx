import prisma from "@/src/lib/prisma";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import ToolID from "./tool";
import Error from "./404";
import RootLayout from "../layout";
import Head from "next/head";



export default async function ToolPage({ params }: { params: { id: any } }) {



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
    const tool = await prisma.tools.update({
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
 <ToolID user={user} tool={tool} ads={ads} />

    ) : (
      <Error />
    )
  }



    </>
   
  )
}
