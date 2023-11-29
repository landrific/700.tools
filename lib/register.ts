
import { PrismaClient } from "@prisma/client";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/app/api/auth/[...nextauth]/route";


const prisma = new PrismaClient;

export const register = async (fullname: any, email: any, image: any) => {
 
  

    const users = await prisma.users.findUnique({
      where: { email: email  },
    });
  
   
  
    if (users) {
      await prisma.users.update({
        where: { email: email },
        data: { name: fullname, email: email, image: image },
      });
    } else {
      await prisma.users.create({
        data: { name: fullname, email: email, image: image, role: "USER", password: ''  },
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

 
 
    export const create = async () => {
 
      const session = await getServerSession(authOptions);

      const user = session?.user || {};

      if (user.email) {
        const users = await prisma.tools.findUnique({
          where: { Owner: user.email   },
        });
      
       
      
        if (users) {
          await prisma.tools.update({
            where: { Owner: user.email },
            data: { plans: plans },
          });
        } else {
          await prisma.tools.create({
            data: { toolName: 'test' , Owner:'test', plans: 'test', twitter:'isma',slogan:'ios', Description:'uii' },
          });
        }
      }
      
    
     
    };