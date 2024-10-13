import Packs from './packs'
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from 'next/navigation';

export default async function Home() {
    const session = await getServerSession(authOptions);

    const user = session?.user || {};

    const subscription = await prisma.subscription.findUnique({
      where: {
        email: user.email || '',
        
        renewsAt: {
          // Use 'gt' (greater than) to filter for future dates
          gt: new Date(),
        },
      
      },
    });
  
    if (subscription) {
      //redirect("/create");
    }

  return <Packs user={user} />;
}
