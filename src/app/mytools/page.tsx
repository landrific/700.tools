
import prisma from '@/src/lib/prisma';
import Link from 'next/link';
import { differenceInDays, parse } from 'date-fns';
import React from 'react';
import styles from './CardLayout.module.css';
import Image from 'next/image';
import { Button, Chip, Tabs } from "@nextui-org/react";

import "./style.css"
import './ProductCard.css';

import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/auth";
import { PlusCircle } from 'lucide-react';
import { Tabs, Tab } from "@nextui-org/react";



export default async function MyTools() {

    const session = await getServerSession(authOptions);

    const user = session?.user || {};

  const mytools = await prisma.tools.findUnique({
    where: {
        Owner: user.email || '',
    }
  })

  const allTools = await prisma.tools.findMany({
    orderBy: {
      createdAt: 'desc', // or 'desc' for descending order
    },
  });
  

  const checkstatus = (tool: any) => {
    // Your logic to determine the status based on the tool URL
    // Replace this with your actual logic
    if (tool.isAccepted) {
      return 'Accepted';
    } else if (tool.Rejected) {
      return 'Rejected';
    } else {
      return 'In Review';
    }
  };

  

  const admins = await prisma.users.findUnique({
    where: {
        email: user.email || '',
    }
  })


let status = '';

 
    if (mytools?.isAccepted) {
      status = 'Accepted';
    } else if (mytools?.isRejected) {
      status = 'Rejected';
    } else {
      status = 'In Review';
    } 
  

  if (mytools?.paidTo && (mytools?.paidTo) < new Date()) {
    status = 'Expired';
  }

  const limitToolName = (toolName: string): string => {
    const words = toolName.split(' ');
    if (words.length > 3) {
      return words.slice(0, 3).join(' ') + '...';
    }
    return toolName;
  };
  

  return (
    <>
    <div className="items-center justify-center w-full" style={{ marginTop: '10px' }}>
    

    
    
    {mytools ? (
      <>
      <p>Click on tool to Edit</p> <br />

      <Link key={mytools.toolUrl} className="card-container" style={{marginTop:'10px', width:'100%'}} href={"/edit/" + mytools.toolUrl} >
    

    <div className="products">
    <Image
      src={mytools.imageURL}
      alt={mytools.toolName}
      height={80}
      width={80}
    />
    <div className="card-content">
    
    <h2 className="product-title" style={{ display: 'inline-block' }}>
      {limitToolName(mytools.toolName)} 
      {mytools.isPromoted || mytools.isVerified ? <Image src={"/verified.png"} style={{minHeight: "5px", margin:'3px', display:'inline'}} alt='verified' width={25} height={25} />
     : "" } </h2>
  
  
      <p className="product-slogan">{mytools.slogan}</p>

      <span style={{
          backgroundColor: getStatusColor(new Date(mytools.paidTo) < new Date() ? 'Expired' : (mytools.isAccepted ? 'Accepted' : (mytools.isRejected ? 'Rejected' : 'In Review'))),
          fontWeight: "18px",
          width: 'fit-content',
          color:'black',
          padding: '2px 15px 2px 15px',
          borderRadius: '50px',
        }}>
          {new Date(mytools.paidTo) < new Date() ? 'Expired' : (mytools.isAccepted ? 'Accepted' : (mytools.isRejected ? 'Rejected' : 'In Review'))}
        </span>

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
    
    {admins?.role === "ADMIN" && (
      <div className="relative" style={{ marginTop:'20px', marginBottom:'10px'}}>
      <div className="absolute inset-0 flex items-center">
        <span className="w-full border-t" />
      </div>
      <div className="relative flex justify-center text-xs uppercase">
        <span className="px-2 bg-background text-muted-foreground">
          ALL TOOLS
        </span>
      </div>
      </div>
    )}

<Tabs
          aria-label="Options"
          selectedKey={selected}
          size="sm"
          
          onSelectionChange={handleSelectionChange}
        >
          <Tab key="day1" title="1 Day"></Tab>
          <Tab key="days7" title="7 Days"></Tab>
          <Tab key="days30" title="30 Days"></Tab>
        </Tabs>

    {admins?.role === "ADMIN" && allTools.length > 0 ? (
        allTools
          .filter(tool => tool.toolUrl !== mytools?.toolUrl) // Exclude mytools from allTools
          .map((product) => (
            <>
            

<Link key={product.toolUrl} className="card-container" style={{marginTop:'10px', width:'100%'}} href={"/review/" + product.toolUrl} >
    

    <div className="products">
    <Image
      src={product.imageURL}
      alt={product.toolName}
      height={80}
      width={80}
      
    />
    <div className="card-content">
    
    <h2 className="product-title" style={{ display: 'inline-block' }}>
      {limitToolName(product.toolName)} 
      {product.isPromoted || product.isVerified ? <Image src={"/verified.png"} style={{minHeight: "5px", margin:'3px', display:'inline'}} alt='verified' width={25} height={25} />
     : "" } </h2>
  
      <p className="product-slogan">{product.slogan}</p>

      <span style={{
          backgroundColor: getStatusColor(new Date(product.paidTo) < new Date() ? 'Expired' : (product.isAccepted ? 'Accepted' : (product.isRejected ? 'Rejected' : 'In Review'))),
          fontWeight: "18px",
          width: 'fit-content',
          color:'black',
          padding: '2px 15px 2px 15px',
          borderRadius: '50px',
        }}>
          {new Date(product.paidTo) < new Date() ? 'Expired' : (product.isAccepted ? 'Accepted' : (product.isRejected ? 'Rejected' : 'In Review'))}
        </span>

    </div>

    
  </div>


</Link>
</>
            ))
            ) : ''}

  
      </div>

  

  

    </>
  );
};

function getStatusColor(status : any) {
  switch (status) {
    case 'Accepted':
      return '#8be54d';
    case 'Rejected':
      return 'red';
    case 'In Review':
      return 'orange';
      case 'Expired':
      return '#b6b713';
    default:
      return 'black'; // Default color for other statuses
  }
}