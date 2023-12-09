'use client'

import { useState, useEffect } from 'react'
import Plans from '@/src/components/plan'

// Main component
export const SubscriptionComponent = ({ sub, plans }) => {

  
  
  // Create a data object that can be passed around the child components
  const [subscription, setSubscription] = useState(() => {
    if (sub) {
      return {
        id: sub.lemonSqueezyId,
        planName: sub.plan?.variantName,
        planInterval: sub.plan?.interval,
        productId: sub.plan?.productId,
        variantId: sub.plan?.variantId,
        status: sub.status,
        renewalDate: sub.renewsAt,
        trialEndDate: sub.trialEndsAt,
        expiryDate: sub.endsAt,
        unpauseDate: sub.resumesAt,
        price: sub.price / 100,
      }
    } else {
      return {}
    }
  })

  if (sub) {

    switch(subscription.status) {

      case 'active':
        return <ActiveSubscription subscription={subscription} setSubscription={setSubscription} />
      // TODO
      // case 'on_trial':
      //   return <TrialSubscription subscription={subscription} setSubscription={setSubscription} />
      // case 'past_due':
      //   return <PastDueSubscription subscription={subscription} setSubscription={setSubscription} />
      // case 'cancelled':
      //   return <CancelledSubscription subscription={subscription} setSubscription={setSubscription} />
      // case 'paused':
      //   return <PausedSubscription subscription={subscription} setSubscription={setSubscription} />
      // case 'unpaid':
      //   return <UnpaidSubscription subscription={subscription} setSubscription={setSubscription} />
      // case 'expired':
      //   return <ExpiredSubscription subscription={subscription} plans={plans} setSubscription={setSubscription} />
    }

  } else {

    return (
      <>
        <p>Please sign up to a paid plan.</p>

        <Plans plans={plans} setSubscription={setSubscription} />
      </>
    )

  }
}

const ActiveSubscription = ({ subscription, setSubscription }) => {
  return (
    <>
      <p className="mb-2">
        You are currently on the <b>{subscription.planName} {subscription.planInterval}ly</b> plan, paying ${subscription.price}/{subscription.planInterval}.
      </p>

      <p className="mb-2">Your next renewal will be on {formatDate(subscription.renewalDate)}.</p>
    </>
  )
}

function formatDate(date) {
  if (!date) return ''
  return new Date(date).toLocaleString('en-US', {
    month: 'short',
    day: "2-digit",
    year: 'numeric'
  })
}