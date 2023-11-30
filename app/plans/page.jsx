"use client"

// pages/index.js

import React, { useState } from 'react';
import Card from './card';
import Link from 'next/link';
import {Button} from "@nextui-org/react";
import {Chip} from "@nextui-org/react";


const HomePage = () => {
  const [selectedCard, setSelectedCard] = useState("Monthly");
 

  const handleCardClick = (cardTitle) => {

    setSelectedCard(cardTitle === selectedCard ? null : cardTitle);

  };

 

  const containerStyle = {
    
    justifyContent: 'center',
    alignItems: 'center',
    width:'100%'
    
  };

  const buttonStyle = {
    marginTop: '20px',
    padding: '10px',
    backgroundColor: 'blue',
    color: 'white',
    borderRadius: '5px',
    cursor: 'pointer',
  };

let plan_link;
if (selectedCard === "Monthly") {
  plan_link = "mnth";
} else if (selectedCard === "Annual") {
  plan_link = "year";
}

const terms = {
  
  color: 'gray',
  marginTop: '5px',
};

const cancel = {
  
  color: 'gray',
  marginTop: '0px',
  
};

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
          content="$49 per year, billed annually"
          price="$49"
          was="$59"
          isSelected={selectedCard === 'Annual'}
          onCardClick={() => handleCardClick('Annual')}
          showSaveBadge={"SAVE 18%"}
        />
        
          <Link href={"/" + plan_link}>
          <Button  style={{width:'100%'}} radius="full" >
        Subscribe & Pay
      </Button>
          </Link>

          <center style={{fontSize:'10px'}}>Cancel Anytime</center>

          <span style={terms}>
            By submitting, you agree to our <Link href={"#"} style={{color:'blue'}}>Terms of Purchase</Link>. Please review our <Link href={"#"} style={{color:'blue'}}>Privacy Policy</Link> for information on how we handle your data.
            </span>
          
         
      </div>
    </div>
  );
};

export default HomePage;
