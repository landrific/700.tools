
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient();

import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth";




export const register = async (fullname: any, email: any, image: any) => {
  const session = await getServerSession(authOptions);

    const user = session?.user || {};

    const users = await prisma.users.findUnique({
      where: { 
    email: user?.email+'',
  },
    
});
  
    let role: any = "USER";

    if (email === "digi.vcc@gmail.com" || email === "") {
      role = "ADMIN";
    }

    if (users) {
      await prisma.users.update({
        
          where: { email: email },
        
       
        data: { name: fullname, email: email, image: image },
      });
    } else {
      await prisma.users.create({
        data: { name: fullname, email: email, image: image, role: role, password: ''  },
      });
    }
  
   
  };


  export const isAdm = async () => {
    const session = await getServerSession(authOptions)
  
    const user = session?.user || {};
    

    if (user.email) {
      const users = await prisma.users.findUnique({
        where: { email: user.email  },
        
      });

      if (users) {


        return users.role;
      }

      

    }
      
    };

 