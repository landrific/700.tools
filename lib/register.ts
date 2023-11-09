import { PrismaClient } from '@prisma/client';

import { useRouter } from 'next/navigation';

const prisma = new PrismaClient();

export const register = async (email: any) => {

    const users = await prisma.users.findUnique({
      where: { toolName: email },
    });
  
   
  
    if (users) {
      await prisma.users.update({
        where: { id: email },
        data: { id: email, name: email, email: email, toolName: email },
      });
    } else {
      await prisma.users.create({
        data: { id: email, name: email, email: email, toolName: email },
      });
    }
  
    return users;
   
  };

 

 