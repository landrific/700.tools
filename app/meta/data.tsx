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

export async function generateMetadata(): Promise<Metadata> {
  
  return {
    title: 'Newsletter', 
    description: 'Newsletter Page for users',
  openGraph: {
    images: 'https://cdn.700.tools/feature.jpg',
  },
  keywords: "Services, Directories, Ai Directories, Ai Tools, Tools, Best Tools",
  }
}
