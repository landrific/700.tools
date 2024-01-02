
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function UpdateRecordsPage() {
  

  
      const updatedFields = await prisma.tools.findFirst({
        where: {
          website: {
            startsWith: 'http',
          },
        },
      });

      

     

      if (updatedFields) {
        const web = updatedFields.website;
        console.log(web);
      await prisma.tools.update({
        where: {
          website: web,
        },
        data: {
            website: web.replace(/^https?:\/\//i, ''),
        }
      });
    }

  



      
    


  return (
    <div>
      FIX THIS:

      {updatedFields?.website}
    </div>
  );
}
