import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

// Initialize Supabase client with your project URL and anon key
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

export async function POST(request: Request) {
  /* Check webhook signature */
  const rawBody = await request.text();
  const secret = "ISMAILKASMI19"; // Replace this with a secret stored in env vars
  const hmac = crypto.createHmac('sha256', secret);
  const digest = hmac.update(rawBody).digest('hex');
  const signature = request.headers.get('X-Signature') || '';

  if (digest !== signature) {
    return new Response('Invalid signature.', { status: 401 });
  }

  /* Parse webhook data */
  const data = JSON.parse(rawBody);
  const eventName = data['meta']['event_name'];
  const attributes = data['data']['attributes'];

  // Define the price calculation logic
  const productPrices = {
    "700.tools (1 Month)": 499,
    "700.tools (1 Year)": 3499,
    "700.tools (One Time Payment)": 3999,
    "1 month": 499,
  };
  const price = productPrices[attributes['product_name']] || 0;

  /* Handle Supabase upsert-like logic */
  const upsertSubscription = async (attributes, price) => {
    // Check if the subscription already exists by email
    const { data: existingSubscription, error: fetchError } = await supabase
      .from('subscriptions')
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
      renews_at: attributes['renews_at'] || new Date(),
      plan: attributes['product_name'],
      price: price || 0,
    };

    if (existingSubscription) {
      // Update existing subscription
      const { error: updateError } = await supabase
        .from('subscriptions')
        .update(subscriptionData)
        .eq('email', attributes['user_email']);

      if (updateError) {
        throw new Error('Failed to update subscription.');
      }
    } else {
      // Create new subscription
      const { error: insertError } = await supabase
        .from('subscriptions')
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
        await upsertSubscription(attributes, price);
        return new Response('OK', { status: 200 });

      default:
        return new Response('Event not supported', { status: 400 });
    }
  } catch (error) {
    console.error('Error handling webhook:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}
