"use client"

// pages/index.js

import React, { useState, useEffect } from 'react';
import Card from './card';
import Link from 'next/link';
import {Button} from "@nextui-org/react";


import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/auth";

const HomePage = () => {
 

  const [selectedCard, setSelectedCard] = useState("Monthly");
  const [email, setEmail] = useState('');

  const handleCardClick = (cardTitle) => {

    setSelectedCard(cardTitle === selectedCard ? null : cardTitle);

  };

  useEffect(() => {
    const fetchSubscriptionStatus = async () => {
      const session = await getServerSession(authOptions);
      const user = session?.user || {};
      const userEmail = user.email || '';

      // Save email to localStorage
      localStorage.setItem('userEmail', userEmail);

      setEmail(userEmail);
    };

    fetchSubscriptionStatus();
  }, []);

  useEffect(() => {
    // Retrieve email from localStorage when the component mounts
    const storedEmail = localStorage.getItem('userEmail');
    if (storedEmail) {
      setEmail(storedEmail);
    }
  }, []); // Empty dependency array to run once on mount
 

  const containerStyle = {
    
    justifyContent: 'center',
    alignItems: 'center',
    width:'100%',
    padding:'30px'

    
  };

 

let plan_link;
if (selectedCard === "Monthly") {
  plan_link = "https://700tools.lemonsqueezy.com/checkout/buy/b08bcdd1-64be-47dd-9d2d-b759f9ba352e?checkout[email]="+email;
} else if (selectedCard === "Annual") {
  plan_link = "https://700tools.lemonsqueezy.com/checkout/buy/b08bcdd1-64be-47dd-9d2d-b759f9ba352e?checkout[email]="+email;
} else if (selectedCard === "One Time Payment") {
  plan_link = "https://700tools.lemonsqueezy.com/checkout/buy/b08bcdd1-64be-47dd-9d2d-b759f9ba352e?checkout[email]="+email;
} else {
  plan_link = '#'
}


  return (
    <div style={containerStyle}>
      <div >
       

<Card
          title="Monthly"
          content="$1 First Month, then $4.99/month"
          price="$1"
          was="$4.99"
          isSelected={selectedCard === 'Monthly'}
          onCardClick={() => handleCardClick('Monthly')}
        />
        <Card
          title="Annual"
          content="$2.91 per month, billed annually"
          price="$34.99"
          was="$59.99"
          isSelected={selectedCard === 'Annual'}
          onCardClick={() => handleCardClick('Annual')}
          showSaveBadge={"SAVE 18%"}
        />
        <div className="relative" style={{marginBottom:'10px'}}>
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="px-2 bg-background text-muted-foreground">
            Or
          </span>
        </div>
      </div>
      <Card
          title="One Time Payment"
          content="Get exclusive Lifetime Access for only $39.99!"
          price="$39.99"
          was="$59.99"
          showSaveBadge={"FIRST 10 ONLY"}
          isSelected={selectedCard === 'One Time Payment'}
          onCardClick={() => handleCardClick('One Time Payment')}
          
        />
        
          <Link href={plan_link}>
          <Button  style={{width:'100%'}} radius="full" >
        Subscribe & Pay
      </Button>
          </Link>

          <center style={{fontSize:'10px'}}>Cancel Anytime</center>

         
            <p className="px-8 text-sm text-center text-muted-foreground">
            By submitting, you agree to our{" "}
              <Link
                href="/terms"
                className="underline underline-offset-4 hover:text-primary"
              >
                Terms & Conditions
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="underline underline-offset-4 hover:text-primary"
              >
                Privacy Policy
              </Link>
              .
            </p>
         
      </div>
    </div>
  );
};

export default HomePage;
