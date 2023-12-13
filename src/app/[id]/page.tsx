"use client"
import React, { useEffect, useState } from 'react';


import prisma from '@/src/lib/prisma';
import Link from 'next/link';
import { differenceInDays, parse } from 'date-fns';

import styles from './CardLayout.module.css';
import Image from 'next/image';
import { Chip } from "@nextui-org/react";

import "../style.css"
import '../ProductCard.css';

// Define the interface for the tool data
interface Tool {
 
  id: number;
  Owner: string;
  toolName: string;
  toolUrl: string;
  slogan: string;
  imageURL: string;
  description: string;
  twitter: string;
  plans: { name: string; price: string }[];
  website: string;
  category: string | null;
  acceptedBy: string | null;
  isPromoted: boolean;
  isAccepted: boolean;
  isRejected: boolean;
  paidTo: Date;
  createdAt: Date;
  updatedAt: Date;

}

const HomePage: React.FC = () => {
  const [data, setData] = useState<Tool[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/data'); // Assuming your API route is '/api/data'
        const jsonData = await response.json();
        setData(jsonData.tools);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

// Function to check if a product is new
const isNewProduct = (createdAt: Date): boolean => {
  // Get the current date
  const currentDate = new Date();

  // Calculate the difference in milliseconds between the current date and the product's creation date
  const differenceInMilliseconds = currentDate.getTime() - createdAt.getTime();

  // Calculate the difference in days
  const differenceInDays = differenceInMilliseconds / (1000 * 60 * 60 * 24);

  // Return true if the product is considered new (created within the last 3 days)
  return differenceInDays < 3;
};



  return (
    <div className='w-full'>
    

    <div className="card-container">
    
    {data && data.length > 0 ? (
  data.map((tool) => (
    <div key={tool.id}>
      <Link className="product-card-wrapper card" key={tool.id} href={`/${tool.toolUrl}`}>
        

<div className="promoted-badge">
{isNewProduct(tool.createdAt) ? (
  <Chip
    size="sm"
    variant="shadow"
    classNames={{
      base: "bg-gradient-to-br from-indigo-500 to-pink-500 border-small border-white/50 shadow-pink-500/30",
      content: "drop-shadow shadow-black text-white",
    }}
  >
    New
  </Chip>
) : null}

                  {tool.isPromoted ? (
                    
                      <Chip size="sm" >Ad</Chip>
                    

                  ): null}

                  <div>
                  </div>


                  </div>

            <div className="products">
            <img
              src={tool.imageURL}
              alt={tool.toolName}
              height={80}
              width={80}
            />
            <div className="card-content">
            
              <h2 className="product-title">{tool.toolName}</h2>
              {tool.twitter ? (
                <div className="flex gap-4">
                  <Chip
                    variant="flat"

                    size="sm"
                  >

                    <Link href={"https://x.com/" + tool.twitter} target="_blank" >@{tool.twitter} </Link>
                  </Chip>

                </div>

              ) : null
              }
              <p className="product-slogan">{tool.slogan}</p>

            </div>
          </div>


         </Link>
         </div>
         ))
         ) : (
  <div className="no-items-found">

    <Image src="/nop.png" alt='no-product' height={320} width={320} />
  </div>
)}

       </div>

  

    </div>
  );
};

export default HomePage;
