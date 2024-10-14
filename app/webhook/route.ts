import prisma from "@/lib/prisma";
import { createHmac, timingSafeEqual } from 'crypto';

import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl!, supabaseKey!);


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
const renews_at = attributes.renews_at;

const newDate = new Date(created_at);
      newDate.setFullYear(newDate.getFullYear() + 100); // Add 100 years


// Subscription management logic with inline renewsAt calculation
const subscriptionData = {
  orderId: attributes.order_number || attributes.order_id,
  name: attributes.user_name,
  email: attributes.user_email,
  status: attributes.status,
  renewsAt: renews_at || newDate,  // Immediately invoked function expression (IIFE) to calculate renewsAt
  plan: attributes.first_order_item?.product_name || attributes.product_name,
  price: attributes.total || attributes.total_usd || attributes.first_order_item?.price || 0,
};

    

switch (eventName) {
  case 'order_created':
  case 'subscription_created':
  case 'subscription_payment_failed':
  case 'subscription_updated':
  case 'subscription_cancelled':
    // Supabase "upsert" using insert with onConflict
    const { error } = await supabase
      .from('subscription') // Assuming the table name is 'subscriptions'
      .insert([subscriptionData], { returning: 'minimal' }) // Insert the data
      .onConflict('user_email') // Upsert conflict on email
      .merge(); // Merge updates if conflict occurs

    if (error) {
      console.error('Error upserting subscription:', error);
      return new Response('Internal Server Error', { status: 500 });
    }

    return new Response('OK', { status: 200 });

  default:
    return new Response('Event not handled', { status: 400 });
}
} catch (error) {
console.error('Error handling webhook:', error);
return new Response('Internal Server Error', { status: 500 });
}

}
