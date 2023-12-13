// utils/db.ts
import { PrismaClient } from '@prisma/client';
import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";

const prisma = new PrismaClient();

export const fetchData = async () => {
  const session = await getServerSession(authOptions);

  const user = session?.user || {};
  
  try {
    const data = await prisma.subscription.findUnique({
      where: {
        email: user.email || '',
        status: 'active',
        renewsAt: {
          // Use 'gt' (greater than) to filter for future dates
          gt: new Date(),
        },
      
      },
    });
    
    return data;
  } catch (error) {
    console.error('Error fetching data from Prisma:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
};
