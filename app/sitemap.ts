import { MetadataRoute } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Fetch data from Prisma
  const prismaData = await prisma.tools.findMany();

  // Close the Prisma client connection
  await prisma.$disconnect();

  // Generate the sitemap
  const sitemapData: MetadataRoute.Sitemap = prismaData.map((item: any) => ({
    url: "https://m.700.tools/" + item.toolUrl,  // Assuming 'website' is the column name
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 0.7,
  }));

  // Add additional static URLs
  const staticURLs: MetadataRoute.Sitemap = [
    {
      url: "https://m.700.tools",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
   
    {
      url: "https://m.700.tools/add",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.7
    },
   
    {
      url: "https://m.700.tools/analytics",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.7
    },
   
    {
      url: "https://m.700.tools/contact",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.7
    },
    {
      url: "https://m.700.tools/create",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.7
    },
    
    {
      url: "https://m.700.tools/features",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.7
    },
    {
      url: "https://m.700.tools/invite/free",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.7
    },
    {
      url: "https://m.700.tools/legal/privacy",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.7
    },
    {
      url: "https://m.700.tools/legal/terms",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.7
    },

    {
      url: "https://m.700.tools/pricing",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.7
    },
    
    {
      url: "https://m.700.tools/signin",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.7
    },
    {
      url: "https://m.700.tools/submit",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.7
    },
    
    
  ];

  // Concatenate Prisma data with static URLs
  const finalSitemap: MetadataRoute.Sitemap = [...staticURLs, ...sitemapData];

  return finalSitemap;
}
