import prisma from '@/src/lib/prisma';

import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";

export default async function checkSubscription() {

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


