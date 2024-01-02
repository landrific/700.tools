import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function UpdateRecordsPage() {
  const updatedFields = await prisma.tools.findFirst({
    where: {
      website: {
        startsWith: { 
          value: 'https://',
          mode: 'insensitive' // make the comparison case-insensitive
        },
      },
    },
  }).catch((error) => {
    console.error('Error finding record:', error);
  });

  if (updatedFields) {
    const web = updatedFields.website;

    // Log the original value before the update
    console.log('Original website value:', web);

    await prisma.tools.update({
      where: {
        website: web,
      },
      data: {
        website: web.replace(/^https?:\/\//i, ''), // make the replacement case-insensitive
      },
    }).catch((error) => {
      console.error('Error updating record:', error);
    });

    // Log the updated value after the update
    console.log('Updated website value:', web);
  }

  // Ensure that the Prisma client is properly closed
  await prisma.$disconnect();

  return (
    <div>
      FIX THIS:
      {updatedFields?.website}
    </div>
  );
}
