import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient();

export default async function ADMIN() {
  const session = await getServerSession(authOptions)
  const user = session?.user || {};

 
 
  const plan = await prisma.plan.findUnique({
    where: {
      variantId: 123831,
    },
  })
  
  let found = "eudch";

  if (!plan) {
    found = "yes"
  } else {
    found = 'no'
  }
 
  return (
    <main>
      <h2>Server Session</h2>

{found} /
      {plan?.variantId ? "yes" : "no"}
      
      
    </main>
  );
}
