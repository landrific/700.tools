
import prisma from './prisma';

import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth";




export const register = async () => {
  const session = await getServerSession(authOptions);

    const user = session?.user || {};

    const users = await prisma.users.findUnique({
      where: { 
    email: user.email+'',
      },
    });
  
    let role: any = "USER";

    if (user.email === "digi.vcc@gmail.com" || user.email === "jihan4lahmar@gmail.com" || user.email === "wfollowusers1@gmail.com" || user.email === "soufianeelbasraoui@gmail.com" || user.email === "ghazwaniyassin4@gmail.com") {
      role = "ADMIN";
    }

    if (users) {
      await prisma.users.update({
        
          where: { email: user.email+'' },
        
      
        data: { name: user.name, email: user.email+'', image: user.image, role: role },
      });
    } else {
      await prisma.users.create({
        data: { name: user.name, email: user.email+'', image: user.image, role: role, password: ''  },
      });
    }
  
   
  };


  export const isAdm = async () => {
    const session = await getServerSession(authOptions)
  
    const user = session?.user || {};
    

    if (session && user.email) {
      const users = await prisma.users.findUnique({
        where: { email: user.email  },
        
      });

      if (users) {


        return users.role;
      }

      

    }
      
    };
