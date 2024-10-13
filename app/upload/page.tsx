"use client"

import { useState } from 'react';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Initialize Supabase client outside the component to reuse across renders
const supabaseUrl = process.env.SUPABASE_URL || 'https://fqogvykzslopftyhgbxq.supabase.co'; // Replace with your Supabase URL
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxb2d2eWt6c2xvcGZ0eWhnYnhxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTMyNjcyNDksImV4cCI6MjAyODg0MzI0OX0.U03OCF7ihkBUXNok08xGomEp3BQDWBoaQDtjhci8dKY'; // Replace with your Supabase anon key
const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

type SubscriptionData = {
  order_id: string;
  name: string;
  email: string;
  status: string;
  product_name: string;
  price: number;
  renews_at: Date;
};

const SubscriptionPage: React.FC = () => {
  const [message, setMessage] = useState<string | null>(null);

  // Define random subscription data generator
  const generateRandomSubscriptionData = (): SubscriptionData => {
    const products = [
      { name: '700.tools (1 Month)', price: 499, duration: 1, unit: 'month' },
      { name: '700.tools (1 Year)', price: 3499, duration: 1, unit: 'year' },
      { name: '700.tools (One Time Payment)', price: 3999, duration: 100, unit: 'year' },
    ];

    const randomIndex = Math.floor(Math.random() * products.length);
    const randomProduct = products[randomIndex];

      // Set renewsAt date
  let renewsAt = new Date(); // Default renewsAt is now
  
 
    renewsAt.setFullYear(renewsAt.getFullYear() + 100); // +100 years for one-time payments
  


    return {
      order_id: 'order_' + Math.random().toString(36).substring(2, 10), // Random order ID
      name: 'User_' + Math.random().toString(36).substring(2, 10), // Random user name
      email: 'user' + Math.random().toString(36).substring(2, 6) + '@example.com', // Random email
      status: 'active', // Example status
      product_name: randomProduct.name,
      price: randomProduct.price,
      renews_at: renewsAt, // Calculate renew date
    };
  };

 

  // Function to create or update a subscription in Supabase
  const upsertSubscription = async (subscriptionData: SubscriptionData) => {
    try {
      // Check if the subscription already exists by email
      const { data: existingSubscription, error: fetchError } = await supabase
        .from('subscription')
        .select('*')
        .eq('email', subscriptionData.email)
        .single();

      if (fetchError && fetchError.code !== 'PGRST116') {
        throw new Error('Failed to fetch subscription.');
      }

      if (existingSubscription) {
        // Update existing subscription
        const { error: updateError } = await supabase
          .from('subscription')
          .update(subscriptionData)
          .eq('email', subscriptionData.email);

        if (updateError) {
          throw new Error('Failed to update subscription.');
        } else {
          setMessage('Subscription updated successfully.');
        }
      } else {
        // Create new subscription
        const { error: insertError } = await supabase
          .from('subscription')
          .insert([subscriptionData]);

        if (insertError) {
          throw new Error('Failed to create subscription.');
        } else {
          setMessage('Subscription created successfully.');
        }
      }
    } catch (error) {
      console.error(error);
      setMessage('An error occurred.');
    }
  };

  // Handle the button click event
  const handleClick = async () => {
    setMessage(null); // Clear message
    const randomSubscriptionData = generateRandomSubscriptionData();
    await upsertSubscription(randomSubscriptionData);
  };

  return (
    <>
    <div>
      <h1>Supabase Subscription Example</h1>
      <button onClick={handleClick}>Create/Update Subscription</button>
      {message && <p>{message}</p>}
    </div>
    </>
  );
};

export default SubscriptionPage;
