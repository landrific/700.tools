"use client";

import { useState } from 'react';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default function UpdateRecordsPage() {
  const [updatedFields, setUpdatedFields] = useState([]);

  const handleUpdateRecords = async () => {
    try {
      // Fetch records that start with "https://"
      const recordsToUpdate = await prisma.tools.findMany({
        where: {
          reffer: {
            startsWith: 'https://',
          },
        },
      });

      // Update the records
      const updatedFields = await Promise.all(
        recordsToUpdate.map(async (record) => {
          // Remove "https://" from the beginning of the URL
          const updatedField = record.reffer.replace(/^https:\/\//, '');

          // Update the specific record
          await prisma.tools.update({
            where: { id: record.id },
            data: {
              reffer: updatedField,
            },
          });

          return updatedField;
        })
      );

      setUpdatedFields(updatedFields);
    } catch (error) {
      console.error('Error updating records:', error);
    }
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
