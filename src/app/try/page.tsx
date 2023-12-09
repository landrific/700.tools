import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient();

export default async function ADMIN() {
  const session = await getServerSession(authOptions)
  const user = session?.user || {};

 
 
    const renewalUsers = await prisma.subscription.findUnique({
      where: {
        email: user.email || '',
        
      },
    });
  
 
  return (
    <main>
      <h2>Server Session</h2>

      
      
     {renewalUsers?.renewsAt && renewalUsers?.renewsAt > new Date ? 'not' : 'expired'}
      
    </main>
  );
}
