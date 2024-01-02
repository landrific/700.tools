
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function UpdateRecordsPage() {
  

          const updatedRecord = await prisma.tools.findFirst({
            where: {
                reffer: {
                  startsWith: 'https://',
                },
              },
            
          });
          const updatedField = updatedRecord.reffer.replace(/^https:\/\//, '');
     


  return (
    <div>
      <button>Update Records</button>

      {updatedField}
    </div>
  );
}
