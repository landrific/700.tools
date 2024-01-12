// metadata.ts
import { Metadata } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Asynchronous function to fetch Prisma data
const getPrismaData = async () => {
  try {
    const data = await prisma.tools.findUnique({
      where: {
        toolUrl: 'animstats',
      },
    });
    return data;
  } catch (error) {
    console.error('Error fetching Prisma data:', error);
    return null;
  }
};

// Export a function to generate metadata with Prisma data
export const generateMetadata = async (): Promise<Metadata> => {
  const prismaData = await getPrismaData();

  // You might want to add additional checks for prismaData validity here

  const metadata: Metadata = {
    title: prismaData?.toolName || 'Default Title', 
    description: 'TEST PAGE',
    openGraph: {
      images: 'https://files.edgestore.dev/dj91o4gftcadelix/myPublicImages/_public/post/b6d541d1-94cc-4303-8f02-c6a68ad46fc3.webp',
    },
    twitter: {
      images: 'https://files.edgestore.dev/dj91o4gftcadelix/myPublicImages/_public/post/b6d541d1-94cc-4303-8f02-c6a68ad46fc3.webp',
    },
  };

  return metadata;
};
