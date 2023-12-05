// pages/api/tools.js

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const tools = await prisma.tools.findMany({
        select: {
          id: true,
          Owner: true,
          toolName: true,
          slogan: true,
          imageURL: true,
          description: true,
          twitter: true,
          plans: true,
          website: true,
          category: true,
          acceptedBy: true,
          isActive: true,
          isPromoted: true,
          isAccepted: true,
          isRejected: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      const toolCount = await prisma.tools.count();

      res.status(200).json({ toolCount, tools });
    } catch (error) {
      console.error('Error fetching tools and count:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    } finally {
      await prisma.$disconnect();
    }
  } else {
    res.status(405).json({ error: 'Method Not Allowed' });
  }
}
