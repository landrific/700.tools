import prisma from '@/src/lib/prisma'
import LemonSqueezy from '@lemonsqueezy/lemonsqueezy.js'

const ls = new LemonSqueezy(process.env.LEMONSQUEEZY_API_KEY)


export async function POST(request) {

  // Make sure request is from Lemon Squeezy
  
  const crypto = require('crypto')

  const rawBody = await request.text()

  const secret = "ISMAILKASMI19"
  const hmac = crypto.createHmac('sha256', secret)
  const digest = Buffer.from(hmac.update(rawBody).digest('hex'), 'utf8')
  const signature = Buffer.from(request.headers.get('X-Signature') || '', 'utf8')

  if (!crypto.timingSafeEqual(digest, signature)) {
    throw new Error('Invalid signature.')
  }

  // Now save the event

  const data = JSON.parse(rawBody)

  

const attributes = data['data']['attributes'];

const order_name = data['meta']['event_name'];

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


if (order_name.startsWith('subscription_')) {

  const test = await prisma.subscription.upsert({
    where: {
      email: attributes['user_email'],
    },
    update: {

      orderId: attributes['order_id'],
      name: attributes['user_name'],
      email: attributes['user_email'],
      status: attributes['status'],
      renewsAt: attributes['renews_at'],
      plan: attributes['product_name'],
      price: price || 0,
        
        

    },

    create: {
      orderId: attributes['order_id'],
        name: attributes['user_name'],
        email: attributes['user_email'],
        status: attributes['status'],
        renewsAt: attributes['renews_at'],
        plan: attributes['product_name'],
        price: price || 0,
    },

   
   });

   const update = const tool = await prisma.tools.update({
    where: {
      Owner: attributes['user_email'],
    },
    data: {

      paidTo: attributes['renews_at'],
      
      
    },

   
   })

} 

const currentDate = new Date();
const futureDate = new Date();
  futureDate.setFullYear(currentDate.getFullYear() + 100);

if (order_name.startsWith('order_')) {

  const test = await prisma.subscription.upsert({
    where: {
      email: attributes['user_email'],
    },
    update: {        
      orderId: attributes['order_number'],
      name: attributes['user_name'],
      email: attributes['user_email'],
      status: attributes['status'],
      
      plan: attributes['first_order_item']['product_name'],
      price: attributes['total'],
    },

    create: {
      orderId: attributes['order_number'],
        name: attributes['user_name'],
        email: attributes['user_email'],
        status: attributes['status'],
        renewsAt: futureDate,
        plan: attributes['first_order_item']['product_name'],
        price: attributes['total'],

    },

  
  });

  
} 

  // Process the event
  // This could be done out of the main thread

  //processEvent(data);

  

  return new Response('Done');
}
