import prisma from '@/src/lib/prisma';

import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import { useRouter } from 'next/navigation';

export default async function checkSubscription({ params }: { params: { id: any } }) {

  const tool = await prisma.tools.findUnique({
    where: {
      toolUrl: params.id,
    },
  });
  
  if (tool) {
    await prisma.tools.update({
      where: { toolUrl: params.id },
      data: {
        views: (tool?.views ?? 0) + 1,
      },
    });
  }
  
  

  const session = await getServerSession(authOptions);

  const user = session?.user || {};


  const subscription = await prisma.subscription.findUnique({
    where: {
      email: user.email || '',
      status: 'active',
      renewsAt: {
        // Use 'gt' (greater than) to filter for future dates
        gt: new Date(),
      },
    
    },
  });

  
 

  return (
    <>
    {subscription ? (
      <p>yees</p>
    ) : "noo" }
    </>
  )
}


