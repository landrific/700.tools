
import prisma from '@/src/lib/prisma';
import Link from 'next/link';
import { differenceInDays, parse } from 'date-fns';
import React from 'react';
import styles from './CardLayout.module.css';
import Image from 'next/image';
import { Button, Chip } from "@nextui-org/react";

import "../style.css"
import '../ProductCard.css';

import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/auth";
import { PlusCircle } from 'lucide-react';


export default async function MyTools() {

    const session = await getServerSession(authOptions);

    const user = session?.user || {};

  const mytools = await prisma.tools.findUnique({
    where: {
        Owner: user.email || '',
    }
  })

// Function to check if a product is new
const isNewProduct = (createdAt: Date): boolean => {
  const currentDate = new Date();
  const differenceInMilliseconds = currentDate.getTime() - createdAt.getTime();
  const differenceInDays = differenceInMilliseconds / (1000 * 60 * 60 * 24);
  return differenceInDays < 3;
};



const MAX_ITEMS = 700; // Maximum number of items to display



  return (
    <>
    <div className="w-full justify-center items-center" style={{ marginTop: '10px' }}>
    

    
    
    {mytools ? (
      <>
      <p>Click on tool to Edit</p> <br />

        <Link className="card-container" style={{marginTop:'10px', width:'100%'}} href={"/edit/" + mytools.toolUrl} >
     
 
             <div className="products">
             <img
               src={mytools.imageURL}
               alt={mytools.toolName}
               height={80}
               width={80}
             />
             <div className="card-content">
             
               <h2 className="product-title">{mytools.toolName}</h2>
               
               <p className="product-slogan">{mytools.slogan}</p>
 
             </div>

            
           </div>


 </Link>

 </>
    ) : (
        <div className="no-items-found">
<Link key="create" href={'/add'}>
          <Button
            radius="full"
            style={{ width:'100%', backgroundColor: '#2589c5', color: 'white', marginBottom:'3px' }}

          >
            <PlusCircle /> Add Tool
          </Button>

          
        </Link>

    <Image src="/nop.png" alt='no-product' height={320} width={320} />
  </div>
    )}
     

       </div>

  

   

    </>
  );
};

