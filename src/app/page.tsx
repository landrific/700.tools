import React from "react";

import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";


import Link from "next/link"
import prisma from '@/src/lib/prisma';

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/components/ui/alert"



import { RocketIcon } from "@radix-ui/react-icons"
import "./style.css"
import './ProductCard.css';

import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure} from "@nextui-org/react";
import Newslett from "./subscribe";
import { PlusCircle } from "lucide-react";



import Image from 'next/image';
import { Chip } from "@nextui-org/react";

import "./style.css"
import './ProductCard.css';

export default async function Page() {
 
  const session = await getServerSession(authOptions);

  const user = session?.user || {};

  const subscription = await prisma.subscription.findUnique({
    where: {
      email: user.email || '',
      status: 'active',
      renewsAt: {
        // Use 'gt' (greater than) to filter for future dates
        gt: new Date(),
      },
    
    },
  });

  const tools = await prisma.tools.findMany({
    where: {
      isAccepted: true,
      
    },
    
  });

  
// Function to check if a product is new
const isNewProduct = (createdAt: Date): boolean => {
  const currentDate = new Date();
  const differenceInMilliseconds = currentDate.getTime() - createdAt.getTime();
  const differenceInDays = differenceInMilliseconds / (1000 * 60 * 60 * 24);
  return differenceInDays < 3;
};

// Shuffle all tools randomly
const shuffledtools = [...tools].sort(() => Math.random() - 0.5);

const sortedtools = shuffledtools.sort((a, b) => {
  if (a.isPromoted && !b.isPromoted) {
    return -1; // Promoted items come first
  } else if (!a.isPromoted && b.isPromoted) {
    return 1; // Promoted items come first
  } else if (!isNewProduct(a.createdAt) && isNewProduct(b.createdAt)) {
    return 1; // Non-new items come after new items
  } else if (isNewProduct(a.createdAt) && !isNewProduct(b.createdAt)) {
    return -1; // New items come first
  } else {
    return 0; // No change in order
  }
});

// Function to filter tools based on search query
const handleSearch = (event:any) => {
  const searchQuery = event.target.value.toLowerCase();

  const filteredtools = tools.filter((product: any) => {
    return (
      product.toolName.toLowerCase().includes(searchQuery) ||
      (product.twitter && product.twitter.toLowerCase().includes(searchQuery)) ||
      product.slogan?.toLowerCase().includes(searchQuery)
    );
  });

  const spots_left = 700 - tools.length;

 if (spots_left <= 0) {

 }

  return (
<>
   <div className="w-full">

<div className="card-container">
 
  <div className="product-card-wrapper card">
    <Alert>
      <RocketIcon className="w-4 h-4" />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        {spots_left > 0 ? <>
          <span className="green-dot"></span>
        </> : <>
          <span className="red-dot"></span>
        </>
        }
        

        <span className="styled-text">
        {spots_left > 0 ? "Only "+spots_left+" Spots Remaining" : "0 Spots Remaining"}
          </span>
        <br />
        Your Access to the Ultimate List of 700 Tools. <br />
        Hand-Selected and Human-Maintained. <p />
      </AlertDescription>
    </Alert>


  </div>


  
<div className="product-card-wrapper card">
   
<Alert style={{paddingTop:'50px'}}>


  {spots_left > 0 ?  (
  
     
        <Link key="create" href={session && subscription ? '/create' : '/plans'}>
          <Button
            radius="full"
            style={{ width:'100%', backgroundColor: '#2589c5', color: 'white', marginBottom:'3px' }}

          >
            <PlusCircle /> Submit Tool
          </Button>

          
        </Link>

       
  ) : ""} 

  <Newslett />


</Alert>
  </div>


</div>

    <div>
          {/* Add the search input */}
          <input
            type="text"
            placeholder="Search..."
            onChange={handleSearch}
            className="search-input"
          />
        </div>


    <div id="card-container" className="card-container">
          {sortedtools.length > 0 ? (
            sortedtools.map((product) => (
              <Link className="product-card-wrapper card" key={product.id} href={`/${product.toolUrl}`}>
        

              <div className="promoted-badge">
              {isNewProduct(product.createdAt) ? (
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
              
                                {product.isPromoted ? (
                                  
                                    <Chip size="sm" >Ad</Chip>
                                  
              
                                ): null}
              
                                <div>
                                </div>
              
              
                                </div>
              
                          <div className="products">
                          <Image
                            src={product.imageURL}
                            alt={product.toolUrl}
                            height={80}
                            width={80}
                          />
                          <div className="card-content">
                          
                            <h2 className="product-title">{product.toolName}</h2>
                            {product.twitter ? (
                              <div className="flex gap-4">
                                <Chip
                                  variant="flat"
              
                                  size="sm"
                                >
              
                                  <Link href={"https://x.com/" + product.twitter} target="_blank" >@{product.twitter} </Link>
                                </Chip>
              
                              </div>
              
                            ) : null
                            }
                            <p className="product-slogan">{product.slogan}</p>
              
                          </div>
                        </div>
              
              
                       </Link>
            ))
          ) : (
            <div className="no-items-found">
              <Image src="/nop.png" alt='no-product' height={320} width={320} />
            </div>
          )}
        </div>
  

    </div>

    
    </>
    
  );
};
}