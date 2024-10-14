import prisma from "@/lib/prisma";
import { createHmac, timingSafeEqual } from 'crypto';




export async function POST(request: Request) {
  try {
    /* Check webhook signature */
    const rawBody = await request.text();
    const secret = "ISMAILKASMI19";
    const hmac = createHmac('sha256', secret);
    const digest = Buffer.from(hmac.update(rawBody).digest('hex'), 'utf8');
    const signatureHeader = request.headers.get('X-Signature') || '';

    const signature = Buffer.from(signatureHeader, 'utf8');

   

    /* Parse webhook data */
    const data = JSON.parse(rawBody);
    const eventName = data.meta.event_name;
    const attributes = data.data.attributes;
    const objId = data.data.id;

   
    
    const created_at = attributes.created_at;
const productName = attributes.product_name;

// Subscription management logic with inline renewsAt calculation
const subscriptionData = {
  orderId: attributes.order_number || attributes.order_id,
  name: attributes.user_name,
  email: attributes.user_email,
  status: attributes.status,
  renewsAt: (function() {
    const baseDate = new Date(created_at);

    // Adjust the date based on the productName
    if (productName === '700.tools (1 Month)') {
      baseDate.setMonth(baseDate.getMonth() + 1); // Add 1 month
    } else if (productName === '700.tools (1 Year)') {
      baseDate.setFullYear(baseDate.getFullYear() + 1); // Add 1 year
    } else if (productName === '700.tools (One Time Payment)') {
      baseDate.setFullYear(baseDate.getFullYear() + 100); // Add 100 years for one-time payment
    }
    
    return baseDate; // Return the adjusted date
  })(),  // Immediately invoked function expression (IIFE) to calculate renewsAt
  plan: attributes.first_order_item?.product_name || attributes.product_name,
  price: attributes.total || attributes.total_usd || attributes.first_order_item?.price || 0,
};

    

    switch (eventName) {
      case 'order_created':
      case 'subscription_created':
      case 'subscription_payment_failed':
      case 'subscription_updated':
      case 'subscription_cancelled':
        await prisma.subscription.upsert({
          where: { email: attributes.user_email },
          update: subscriptionData,
          create: subscriptionData,
        });
        return new Response('OK', { status: 200 });

      default:
        return new Response('Event not handled', { status: 400 });
    }
  } catch (error) {
    console.error('Error handling webhook:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}
