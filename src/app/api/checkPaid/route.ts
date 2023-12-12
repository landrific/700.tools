// pages/api/checkSubscription.ts
import { NextApiRequest, NextApiResponse } from 'next';
import prisma from '@/src/lib/prisma';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const { userEmail } = req.query;

    if (!userEmail || typeof userEmail !== 'string') {
      return res.status(400).json({ message: 'Invalid or missing user email' });
    }

    const subscription = await prisma.subscription.findFirst({
      where: {
        email: userEmail,
        status: 'active',
        renewsAt: {
          gte: new Date(), // Check if renewsAt is greater than or equal to the current date
        },
      },
    });

    if (subscription) {
      return res.status(200).json({ message: 'Subscription exists', subscription });
    } else {
      return res.status(404).json({ message: 'Subscription not found' });
    }
  } catch (error) {
    console.error('Error checking subscription:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
}
