import React, { Suspense } from "react";
import BlogsPage from "./blogs";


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
 


  const tools = await prisma.tools.findMany({
    where: {
      isAccepted: true,

      paidTo: {
        gt: new Date(),
      }
    }
  });

  const spots_left = 700 - tools.length;


  return (

    
   <div className="w-full">

<div className="card-container">
 
  <div className="product-card-wrapper alerts">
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


  
<div className="product-card-wrapper alerts">
   
<Alert style={{paddingTop:'50px'}}>


  {spots_left > 0 ?  (
  
     
        <Link key="create" href={'/add'}>
          <Button
            radius="full"
            style={{ width:'100%', backgroundColor: '#2589c5', color: 'white', marginBottom:'3px' }}

          >
            <PlusCircle /> Add Tool
          </Button>

          
        </Link>

       
  ) : ""} 

  <Newslett />


</Alert>
  </div>


</div>

    <BlogsPage posts={tools} />

    </div>
   
    
  );
};

export default BlogsPage1;
