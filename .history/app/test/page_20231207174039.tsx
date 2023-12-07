import React, { Suspense } from "react";
import BlogsPage from "./blogs";

import Image from "next/image";
import Link from "next/link"
import prismadb from '@/lib/prismadb';

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"



import { RocketIcon } from "@radix-ui/react-icons"
import "../style.css"
import '../ProductCard.css';
import { Inter as FontSans } from "next/font/google"

import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure} from "@nextui-org/react";



import { SignUpFormReact } from "@/components/newsletter";
import Newslett from "./subscribe";
import { PlusCircle } from "lucide-react";



const BlogsPage1 = async () => {
 


  const counts = await prismadb.tools.count({
    where: {
      isAccepted: true,
    }
    
  });

  const spots_left = 700 - counts;

 if (spots_left <= 0) {

 }

  return (
    <>
    <Suspense>
   <div style={{width:'100%'}}>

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

<div className="">
  {spots_left > 0 ?  (
  
     
        <Link key="create" href={'/create'}>
          <Button
            radius="full"
            style={{ width:'100%', backgroundColor: '#2589c5', color: 'white', marginBottom:'3px' }}

          >
            <PlusCircle /> Submit Tool
          </Button>

          
        </Link>

       
  ) : ""} 

  <Newslett />

</div>
</Alert>
  </div>


</div>

    <BlogsPage />

    </div>
    </Suspense>
    </>
    
  );
};

export default BlogsPage1;
