// pages/api/webhooks.tsx

import { NextApiRequest, NextApiResponse } from 'next';
import { IncomingMessage } from 'http';

export default async function handler(
  req: NextApiRequest | IncomingMessage,
  res: NextApiResponse
) {
  if (req.method === 'POST') {
    // Handle the webhook payload here
    const payload = req.body;

    // Process the payload as needed
    // ...

    // Send a response
    res.status(200).json({ success: true });
  } else {
    // Handle other HTTP methods if necessary
    res.status(405).end(); // Method Not Allowed
  }
}
