
import prisma from "@/lib/prisma"
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

// Initialize Supabase client with your project URL and anon key
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);

export async function POST(request: Request) {

  /* Check webhook signature */

  const crypto = require('crypto');

  const rawBody = await request.text()

  const secret = "ISMAILKASMI19";
  const hmac = crypto.createHmac('sha256', secret);
  const digest = Buffer.from(hmac.update(rawBody).digest('hex'), 'utf8');
  const signature = Buffer.from(request.headers.get('X-Signature') || '', 'utf8');

  if (!crypto.timingSafeEqual(digest, signature)) {
    throw new Error('Invalid signature.');
  }

  /* Parse webhook data */

  const data = JSON.parse(rawBody)

  const eventName = data['meta']['event_name']
  const obj = data['data']['attributes']
  const attributes = data['data']['attributes']
  const objId = data['data']['id']

  let eventData

  const currentDate = new Date();
const futureDate = new Date();

let price = 0;

if (attributes['product_name'] === "700.tools (1 Month)") {
price = 499;
} else if (attributes['product_name'] === "700.tools (1 Year)") {
  price = 3499;
  } else if (attributes['product_name'] === "700.tools (One Time Payment)") {
    price = 3999;
    } else if (attributes['product_name'] === "1 month") {
      price = 499;
      }

      
       // Set renewsAt date
  let renewsAt = new Date(); // Default renewsAt is now
  if (attributes['product_name'] === "700.tools (1 Month)") {
    renewsAt.setMonth(renewsAt.getMonth() + 1); // +1 month for monthly subscription
  } else if (attributes['product_name'] === "700.tools (1 Year)") {
    renewsAt.setFullYear(renewsAt.getFullYear() + 1); // +1 year for yearly subscription
  } else if (attributes['product_name'] === "700.tools (One Time Payment)") {
    renewsAt.setFullYear(renewsAt.getFullYear() + 100); // +100 years for one-time payments
  }


/* Handle Supabase upsert-like logic */
const upsertSubscription = async (attributes: { [x: string]: any; }, price: number, renewsAt: Date) => {
  // Check if the subscription already exists by email
  const { data: existingSubscription, error: fetchError } = await supabase
    .from('subscription')
    .select('*')
    .eq('email', attributes['user_email'])
    .single(); // Fetch a single result

  if (fetchError && fetchError.code !== 'PGRST116') {
    // Handle any fetch errors except for "row not found" (404-like errors)
    throw new Error('Failed to fetch subscription.');
  }

  // Prepare subscription data object
  const subscriptionData = {
    order_id: attributes['order_id'] || attributes['order_number'],
    name: attributes['user_name'],
    email: attributes['user_email'],
    status: attributes['status'],
    renews_at: renewsAt, // Use the calculated renewsAt date
    plan: attributes['product_name'],
    price: price || 0,
  };

  if (existingSubscription) {
    // Update existing subscription
    const { error: updateError } = await supabase
      .from('subscription')
      .update(subscriptionData)
      .eq('email', attributes['user_email']);

    if (updateError) {
      throw new Error('Failed to update subscription.');
    }
  } else {
    // Create new subscription
    const { error: insertError } = await supabase
      .from('subscription')
      .insert([subscriptionData]);

    if (insertError) {
      throw new Error('Failed to create subscription.');
    }
  }
};

/* Handle event types */
try {
  switch (eventName) {
    case 'order_created':
    case 'subscription_created':
    case 'subscription_payment_failed':
    case 'subscription_updated':
    case 'subscription_cancelled':
      await upsertSubscription(attributes, price, renewsAt);
      return new Response('OK', { status: 200 });

    default:
      return new Response('Event not supported', { status: 400 });
  }
} catch (error) {
  console.error('Error handling webhook:', error);
  return new Response('Internal Server Error', { status: 500 });
}

}