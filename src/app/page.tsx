import React from "react";
import BlogsPage from "./blogs";



import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";

import Image from "next/image";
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



const BlogsPage1 = async () => {
 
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

  const counts = await prisma.tools.count({
    where: {
      isAccepted: true,
    }
    
  });

  const spots_left = 700 - counts;

 if (spots_left <= 0) {

 }

  return (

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

    <BlogsPage />

    </div>
   
    
  );
};

export default BlogsPage1;
