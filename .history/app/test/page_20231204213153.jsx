// pages/index.js (or your API route)

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const tools = await prisma.tools.findMany({
        select: {
          toolName: true,
        },
      });

      res.status(200).json(tools.map(tool => tool.toolName));
    } catch (error) {
      console.error('Error fetching tool names:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    } finally {
      await prisma.$disconnect();
    }
  } else {
    res.status(405).json({ error: 'Method Not Allowed' });
  }
}
