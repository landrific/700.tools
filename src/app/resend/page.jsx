
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function UpdateRecordsPage() {
  

  
      const updatedFields = await prisma.tools.findFirst({
        where: {
          website: {
            startsWith: 'https://',
          },
        },
      });

      const web = updatedFields.website;

      await prisma.tools.update({
        where: {
          website: web,
        },
        data: {
            website: web.replace(/^https:\/\//, ''),
        }
      });
      

      const webbb = web.replace(/^https:\/\//, '');



      
    


  return (
    <div>
      <button>Update Records</button>

      {updatedFields.website} / {webbb}
    </div>
  );
}
