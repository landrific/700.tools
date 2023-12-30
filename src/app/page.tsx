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

const metadata = {
  title: '700.tools - List and Grow Your Tools',
  description: "700.tools is a dynamic platform that empowers tool owners to effortlessly list their services, expand their reach, and maximize growth potential. Join our community of tool enthusiasts and enthusiasts alike, and experience the ultimate hub for tool sharing and discovery. Whether you're a professional offering your services or a user in need, 700.tools is your go-to destination for connecting and thriving in the world of tools.",
  image: 'https://cdn.700.tools/feature.jpg',
};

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
<html lang="en">
      <head>
      <link rel="icon" type="image/x-icon" href="/favicon.png" sizes="any" />
    <title>{metadata.title}</title>
  <meta name="description" content={metadata.description} />
  <meta property="og:title" content={metadata.title} />
  <meta property="og:description" content={metadata.description} />
  <meta property="og:image" content={metadata.image} />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={metadata.title} />
  <meta name="twitter:description" content={metadata.description} />
  <meta name="twitter:image" content={metadata.image} />
  </head>
  <body>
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
    </body>
    </html>
   
    
  );
};

export default BlogsPage1;
