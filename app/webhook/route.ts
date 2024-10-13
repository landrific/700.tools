
import prisma from "@/lib/prisma"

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


  const created_at = attributes['created_at'];
  const productName = attributes['product_name'];

  let renewsAt = new Date(created_at);

  // Adjust renewsAt based on the product_name
  if (productName === '700.tools (1 Month)') {
    renewsAt.setMonth(renewsAt.getMonth() + 1); // Add 1 month
  } else if (productName === '700.tools (1 Year)') {
    renewsAt.setFullYear(renewsAt.getFullYear() + 1); // Add 1 year
  } else if (productName === '700.tools (One Time Payment)') {
    renewsAt.setFullYear(renewsAt.getFullYear() + 120); // Add 100 years
  }
      


  switch (eventName) {

    case 'order_created':

   await prisma.subscription.upsert({
        where: {
          email: attributes['user_email'],
        },
        update: {        
          orderId: attributes['order_number'],
          name: attributes['user_name'],
          email: attributes['user_email'],
          status: attributes['status'],
          renewsAt: renewsAt,
          plan: attributes['first_order_item']['product_name'],
          price: attributes['total'] || attributes['total_usd'] || attributes['first_order_item']['price'] || 0,
        },
    
        create: {
          orderId: attributes['order_number'],
            name: attributes['user_name'],
            email: attributes['user_email'],
            status: attributes['status'],
            renewsAt: renewsAt,
            plan: attributes['first_order_item']['product_name'],
            price: attributes['total'] || attributes['total_usd'] || attributes['first_order_item']['price'] || 0,
    
        },
    
      
      });

      
      return new Response('OK')
    
    case 'subscription_created':

    await prisma.subscription.upsert({
        where: {
          email: attributes['user_email'],
        },
        update: {
    
          orderId: attributes['order_id'],
          name: attributes['user_name'],
          email: attributes['user_email'],
          status: attributes['status'],
          renewsAt: renewsAt,
          plan: attributes['product_name'],
         price: attributes['total'] || attributes['total_usd'] || attributes['first_order_item']['price'] || 0,
            
            
    
        },
    
        create: {
          orderId: attributes['order_id'],
            name: attributes['user_name'],
            email: attributes['user_email'],
            status: attributes['status'],
            renewsAt: renewsAt,
            plan: attributes['product_name'],
           price: attributes['total'] || attributes['total_usd'] || attributes['first_order_item']['price'] || 0,
        },
    
       
      });

      
      return new Response('OK')

       case 'subscription_payment_failed':
      
       await prisma.subscription.upsert({
        where: {
          email: attributes['user_email'],
        },
        update: {
    
          orderId: attributes['order_id'],
          name: attributes['user_name'],
          email: attributes['user_email'],
          status: attributes['status'],
          renewsAt: renewsAt,
          plan: attributes['product_name'],
         price: attributes['total'] || attributes['total_usd'] || attributes['first_order_item']['price'] || 0,
            
            
    
        },
    
        create: {
          orderId: attributes['order_id'],
            name: attributes['user_name'],
            email: attributes['user_email'],
            status: attributes['status'],
            renewsAt: renewsAt,
            plan: attributes['product_name'],
           price: attributes['total'] || attributes['total_usd'] || attributes['first_order_item']['price'] || 0,
        },
    
       
      });
      
      
      return new Response('OK')

      case 'subscription_updated':

      await prisma.subscription.upsert({
        where: {
          email: attributes['user_email'],
        },
        update: {
    
          orderId: attributes['order_id'],
          name: attributes['user_name'],
          email: attributes['user_email'],
          status: attributes['status'],
          renewsAt: renewsAt,
          plan: attributes['product_name'],
         price: attributes['total'] || attributes['total_usd'] || attributes['first_order_item']['price'] || 0,
            
            
    
        },
    
        create: {
          orderId: attributes['order_id'],
            name: attributes['user_name'],
            email: attributes['user_email'],
            status: attributes['status'],
            renewsAt: renewsAt,
            plan: attributes['product_name'],
           price: attributes['total'] || attributes['total_usd'] || attributes['first_order_item']['price'] || 0,
        },
    
       
      });
      
     
      return new Response('OK')

      case 'subscription_cancelled':
      
      await prisma.subscription.upsert({
        where: {
          email: attributes['user_email'],
        },
        update: {
    
          orderId: attributes['order_id'],
          name: attributes['user_name'],
          email: attributes['user_email'],
          status: attributes['status'],
          renewsAt: renewsAt,
          plan: attributes['product_name'],
         price: attributes['total'] || attributes['total_usd'] || attributes['first_order_item']['price'] || 0,
            
            
    
        },
    
        create: {
          orderId: attributes['order_id'],
            name: attributes['user_name'],
            email: attributes['user_email'],
            status: attributes['status'],
            renewsAt: renewsAt,
            plan: attributes['product_name'],
           price: attributes['total'] || attributes['total_usd'] || attributes['first_order_item']['price'] || 0,
        },
    
       
      });
      
      
      
      
      return new Response('OK')

    
  }

  

}