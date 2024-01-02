
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function UpdateRecordsPage() {
  

          const updatedRecord = await prisma.tools.update({
            where: {
                reffer: {
                  startsWith: 'https://',
                },
              },
            
          });
          const updatedField = updatedRecord.reffer.replace(/^https:\/\//, '');
     


  return (
    <div>
      <button onClick={handleUpdateRecords}>Update Records</button>

      {updatedField}
    </div>
  );
}
