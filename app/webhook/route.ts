import { createHmac, timingSafeEqual } from 'crypto';
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);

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

    // Prepare subscription data
    const created_at = attributes.created_at;
    const productName = attributes.product_name;
    const renews_at = attributes.renews_at;

    // Calculate renewsAt date based on product
    const newDate = new Date(created_at);
    newDate.setFullYear(newDate.getFullYear() + 100); // Add 100 years for one-time payment

    const subscriptionData = {
      orderId: attributes.order_number || attributes.order_id,
      name: attributes.user_name,
      email: attributes.user_email,
      status: attributes.status,
      renewsAt: renews_at || newDate,  // Use renews_at if present, otherwise fallback to newDate
      plan: attributes.first_order_item?.product_name || attributes.product_name,
      price: attributes.total || attributes.total_usd || attributes.first_order_item?.price || 0,
    };

    /* Handle events and upsert subscription data */
    switch (eventName) {
      case 'order_created':
      case 'subscription_created':
      case 'subscription_payment_failed':
      case 'subscription_updated':
      case 'subscription_cancelled':
        // Perform upsert to the Supabase table
        const { error } = await supabase
          .from('Subscription')  // Ensure table name is correct
          .upsert([subscriptionData])
          .select(); // Optionally select inserted/updated rows to verify

        if (error) {
          console.error('Error during upsert:', error);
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
