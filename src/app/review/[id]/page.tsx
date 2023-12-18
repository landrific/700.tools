import prisma from "@/src/lib/prisma";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import ReviewID from "./id";



export default async function Review({ params }: { params: { id: any } }) {


  const session = await getServerSession(authOptions);

  const user = session?.user || {};

  
  const tool = await prisma.tools.findUnique({
    where: {
      toolUrl: params.id,
           
    },
  });

  const founder = await prisma.users.findUnique({
    where: {
      email: tool?.Owner || '',           
    },
  });

  const admins = await prisma.users.findUnique({
    where: {
      email: user.email || '',           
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

<ReviewID user={user} tool={tool} founder={founder} admins={admins} />
    
    </>
   
  )
}
