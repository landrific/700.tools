import prisma from "@/src/lib/prisma";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import ToolID from "./tool";


export default async function checkSubscription({ params }: { params: { id: any } }) {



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
  
  if (tool && tool.isAccepted) {
    
    await prisma.tools.update({
      where: { toolUrl: params.id },
      data: {
        views: (tool?.views ?? 0) + 1,
      },
    });
  }

  return (
    <>

<ToolID user={user} tool={tool} />
    
    </>
   
  )
}
