import { PrismaClient } from '@prisma/client';

import LemonSqueezy from '@lemonsqueezy/lemonsqueezy.js'
const ls = new LemonSqueezy(process.env.LEMONSQUEEZY_API_KEY)

const prisma = new PrismaClient();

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

  // Save the event

  const data = JSON.parse(rawBody)

 
  const obj = data.body['data']

  const event = await prisma.webhookEvent.create({
    data: {
      eventName: data['meta']['event_name'],
      body: data,
      processed: true,
    },
  })

  const user = await prisma.subscription.findUnique({
    where: {
      email: obj['attributes']['user_email'],
    }
   });

   if (user) {
    await prisma.subscription.update({
      where: {
        email: obj['attributes']['user_email'],
      },

      data:{
        email: 'updt',
        

      }
    })
   } else {

    await prisma.subscription.create({
     
      data:{
        email: 'test',
        lemonSqueezyId: 'id',
        orderId: 'ord',
        name: obj['attributes']['user_name'],
      


      }
    })
   }

  // Process the event
  // This could be done out of the main thread

  // TODO
  processEvent(event)
  
  return new Response('Done')
}


async function processEvent(event) {

    let processingError = ''
  
    
      const obj = event.body['data']
  
     const user = await prisma.subscription.findUnique({
      where: {
        email: obj['attributes']['user_email'],
      }
     });

     if (user) {
      await prisma.subscription.update({
        where: {
          email: obj['attributes']['user_email'],
        },

        data:{
          email: 'updt',
          

        }
      })
     } else {

      await prisma.subscription.create({
       
        data:{
          email: 'test',
          lemonSqueezyId: 'id',
          orderId: 'ord',


        }
      })
     }
  
    }
  