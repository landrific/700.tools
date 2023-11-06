
import prismadb from "@/lib/prismadb";



export const register = async (nm: string, em: string) => {

    const users = await prismadb.user.findUnique({
      where: { id: 6 },
    });
  
   
  
    if (users) {
      await prismadb.user.update({
        where: { id: 6 },
        data: { name: nm, email: em},
      });
    } else {
      await prismadb.user.create({
        data: { name: nm, email: em },
      });
    }
  
    return users;
   
  };

  export const register2 = async (uid: any) => {

    const users = await prismadb.user.findUnique({
      where: { id: uid },
    });
  
   
  
    
  
    return users;
   
  };

 