import prisma from "@/src/lib/prisma";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import ToolID from "./tool";
import Error from "./404";
import RootLayout from "../layout";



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
    <RootLayout title={tool?.toolName} image={tool?.imageURL}>
{tool ? (
 <ToolID user={user} tool={tool} />
) : (
  <Error />
)
}
</RootLayout>
    </>
   
  )
}
