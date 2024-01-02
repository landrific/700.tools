"use client";

import { useState } from 'react';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default function UpdateRecordsPage() {
  const [updatedFields, setUpdatedFields] = useState([]);

  const handleUpdateRecords = async () => {

      const recordsToUpdate = await prisma.tools.findMany({
        where: {
          reffer: {
            startsWith: 'https://',
          },
        },
      });

      

      setUpdatedFields(recordsToUpdate);
    
  };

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
