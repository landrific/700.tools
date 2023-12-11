import prisma from '@/src/lib/prisma'
import LemonSqueezy from '@lemonsqueezy/lemonsqueezy.js'

const ls = new LemonSqueezy(process.env.LEMONSQUEEZY_API_KEY)


async function processEvent(event) {


  let processingError = ''

  const customData = event.body['data']['attributes'] || null

  await prisma.test.create ({
    data:{
      email: customData['user_email'] + 'foo9',
      order: 'test'
      
    }
  })

  if (!customData || !customData['user_email']) {

    processingError = 'No user ID, can\'t process'

    await prisma.test.create ({
      data:{
        email: data['user_email'] + 'no-user',
        order: 'test'
        
      }
    })

  } else {

    const obj = event.body['data']

    await prisma.test.create ({
      data:{
        email: data['user_email'] + '3aadi',
        order: 'test'
        
      }
    })
    
    if (event.eventName.startsWith('subscription_payment_')) {
      // Save subscription invoices; obj is a "Subscription invoice"

      await prisma.test.create ({
        data:{
          email: data['user_email'] + 'payment_',
          order: 'test'
          
        }
      })

      /* Not implemented */

    } else if (event.eventName.startsWith('subscription_')) {
      // Save subscriptions; obj is a "Subscription"

      const data = obj['attributes']

      // We assume the Plan table is up to date
      const plan = await prisma.plan.findUnique({
        where: {
          variantId: data['variant_id']
        },
      })

      if (!plan) {

        processingError = 'Plan not found in DB. Could not process webhook event.'

        await prisma.test.create ({
          data:{
            email: data['user_email'] + '!plan',
            order: 'procss'
            
          }
        })


      } else {

        // Update the subscription

        const lemonSqueezyId = parseInt(obj['id'])

        // Get subscription's Price object
        // We save the Price value to the subscription so we can display it in the UI
        let priceData = await ls.getPrice({ id: data['first_subscription_item']['price_id'] })

        const updateData = {
          orderId: data['order_id'],
          name: data['user_name'],
          email: data['user_email'],
          status: data['status'],
          renewsAt: data['renews_at'],
          endsAt: data['ends_at'],
          trialEndsAt: data['trial_ends_at'],
          planId: plan['id'],
          userId: customData['user_id'],
          price: priceData['data']['attributes']['unit_price'],
          subscriptionItemId: data['first_subscription_item']['id'],
          // Save this for usage-based billing reporting; no need to if you use quantity-based billing
          isUsageBased: data['first_subscription_item']['is_usage_based'],
        }

        await prisma.test.create ({
          data:{
            email: data['user_email'] + 'test',
            order: 'test'
            
          }
        })
        const createData = updateData
        createData.lemonSqueezyId = lemonSqueezyId
        createData.price = plan.price

        try {
          // Create/update subscription
          await prisma.subscription.upsert({
            where: {
              lemonSqueezyId: lemonSqueezyId
            },
            update: updateData,
            create: createData,
          })
        } catch (error) {
          processingError = error
          console.log(error)
        }

      }

    } else if (event.eventName.startsWith('order_')) {
      // Save orders; obj is a "Order"
      await prisma.test.create ({
        data:{
          email: data['user_email'] + 'order_',
          order: 'test'
          
        }
      })
      /* Not implemented */

    } else if (event.eventName.startsWith('license_')) {
      // Save license keys; obj is a "License key"
      await prisma.test.create ({
        data:{
          email: data['user_email'] + 'licence_',
          order: 'test'
          
        }
      })
      /* Not implemented */

    }

    try {
      // Mark event as processed
      await prisma.webhookEvent.update({
        where: {
          id: event.id
        },
        data: {
          processed: true,
          processingError
        }
      })
    } catch (error) {
      console.log(error)
      await prisma.test.create ({
        data:{
          email: data['user_email'] + 'catch',
          order: 'test'
          
        }
      })
    }

  }
}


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

  const data1 = data['data'];

  const obj = event.body['data']

  const emm = obj['attributes']
  const event = await prisma.webhookEvent.create({
    data: {
      eventName: data['meta']['event_name'],
      body: data
    },
  })

  await prisma.test.create ({
    data:{
      email: emm['user_email'] + 'POST',
      order: data1['attributes']['user_email'] + 'P-ORDER',
      third: data['attributes']['user_email'] + 'kkk',
      
    }
  })
  // Process the event
  // This could be done out of the main thread

  processEvent(event)
  make();

  return new Response('Done');
}

async function make() {

await prisma.test.create ({
    data:{
      email: 'foo9',
      order: 'make'
      
    }
  })

}