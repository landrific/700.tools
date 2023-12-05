// pages/api/tools.ts

import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const tools = await prisma.tools.findMany({
      where: {},
    });

    res.status(200).json(tools);
  } catch (error) {
    console.error('Error getting tools:', error);
    res.status(500).json({ error: 'Error getting tools', status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
