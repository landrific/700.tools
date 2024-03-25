"use client"

// pages/index.js

import React, { useState, useEffect } from 'react';
import Card from './card';
import Link from 'next/link';
import {Button} from "@nextui-org/react";

interface Props {
  
  
  user: any;
}

export default function Packs({ user }: Props) {
 

  const [selectedCard, setSelectedCard] = useState("Monthly");
  

  const handleCardClick = (cardTitle: any) => {

    setSelectedCard(cardTitle === selectedCard ? null : cardTitle);

  };

 

  const containerStyle = {
    
    justifyContent: 'center',
    alignItems: 'center',
    width:'100%',
    paddingTop: '15px'
    
    
  };


const wdiscount = (user.email ? ("checkout[email]="+user.email) : '')+ (user.name ? ("&checkout[name]="+user.name + "&") : '') + "checkout[discount_code]=FIRSTMONTH";
const nodiscount = (user.email ? ("checkout[email]="+user.email) : '')+ (user.name ? ("&checkout[name]="+user.name + "&") : '');

let plan_link;
if (selectedCard === "Monthly") {
  plan_link = "https://pay.700.tools/checkout/buy/eca8e7d8-6d87-431c-8b81-4c33af97ee8d?" + wdiscount;
} else if (selectedCard === "Annual") {
  plan_link = "https://pay.700.tools/checkout/buy/ffa40eed-7222-4daa-821f-6764db3499f7?" + nodiscount;
} else if (selectedCard === "One Time Payment") {
  plan_link = "https://pay.700.tools/checkout/buy/5031a095-7266-4d81-a9b1-680432136a85?" + nodiscount;
} else {
  plan_link = '#'
}


  return (
    <div className='mx-auto max-w-2xl-c'>
    <div style={containerStyle}>
      <div >
      

<Card
          title="Monthly"
          content="1st month: $1, then $4.99/month!"
          price="$1"
          was="$4.99"
          isSelected={selectedCard === 'Monthly'}
          onCardClick={() => handleCardClick('Monthly')}
          showSaveBadge={""}
          offer={""}
        />
        <Card
          title="Annual"
          content="Yearly at $34.99 – less than $2.92/month!"
          price="$34.99"
          was="$59.99"
          isSelected={selectedCard === 'Annual'}
          onCardClick={() => handleCardClick('Annual')}
          showSaveBadge={"SAVE 18%"}
          offer={""}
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
          content="First 10 customers: $39.99 for a lifetime. Don't miss out!"
          price="$39.99"
          was="$99.99"
          offer={"FIRST 10 ONLY"}
          showSaveBadge={""}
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
                href="/legal/terms"
                className="underline underline-offset-4 hover:text-primary"
              >
                Terms & Conditions
              </Link>{" "}
              and{" "}
              <Link
                href="/legal/privacy"
                className="underline underline-offset-4 hover:text-primary"
              >
                Privacy Policy
              </Link>
              .
            </p>
         
      </div>
    </div>
    </div>
  );
};


