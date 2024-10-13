'use client'
import prisma from "@/lib/prisma";
import { createHmac, timingSafeEqual } from 'crypto';
import { useEffect, useState } from "react";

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

    const createdAt = attributes.created_at;
    const productName = attributes.product_name;

    const [renewsAt, setRenewsAt] = useState(() => new Date(createdAt));

    useEffect(() => {
      const adjustRenewsAt = () => {
        const currentDate = new Date(createdAt);
        
        if (productName === '700.tools (1 Month)') {
          const currentMonth = currentDate.getMonth();
          currentDate.setMonth(currentMonth + 1);
  
          // Handle month overflow
          if (currentDate.getMonth() !== (currentMonth + 1) % 12) {
            currentDate.setDate(0); // Set to the last day of the previous month if overflow
          }
        } else if (productName === '700.tools (1 Year)') {
          currentDate.setFullYear(currentDate.getFullYear() + 1);
        } else if (productName === '700.tools (One Time Payment)') {
          currentDate.setFullYear(currentDate.getFullYear() + 100); // 100-year extension
        }
  
        setRenewsAt(currentDate); // Update the state
      };
  
      adjustRenewsAt();
    }, [createdAt, productName]);


    // Subscription management logic
    const subscriptionData = {
      orderId: attributes.order_number || attributes.order_id,
      name: attributes.user_name,
      email: attributes.user_email,
      status: attributes.status,
      renewsAt: renewsAt,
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
