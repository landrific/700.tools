
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function UpdateRecordsPage() {
  

  
      const updatedFields = await prisma.tools.findMany({
        where: {
          reffer: {
            startsWith: 'https://',
          },
        },
      });

      
    


  return (
    <div>
      <button onClick={handleUpdateRecords}>Update Records</button>

      {updatedFields.length > 0 && (
        <div>
          <h2>Updated Fields:</h2>
          <ul>
            {updatedFields.map((field, index) => (
              <li key={index}>{field}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
