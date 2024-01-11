import prisma from "@/src/lib/prisma";

import Error from "../../[id]/404";

import { redirect } from 'next/navigation';

export default async function checkSubscription({ params }: { params: { id: any } }) {


  const tool = await prisma.tools.findUnique({
    where: {
      toolUrl: params.id,
    },
  });

  if (tool && tool.website) {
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

    const url = tool?.website;
  redirect("https://" + url +"/?ref=700.tools");
  }  else {
    return <Error />
  }



  return (
    <>
   
    </>
   
  )
}
