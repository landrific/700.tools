
import prisma from '@/lib/prisma';
import Link from 'next/link';
import { differenceInDays, parse } from 'date-fns';
import React from 'react';
import styles from './CardLayout.module.css';
import Image from 'next/image';
import { Button, Chip } from "@nextui-org/react";

import "./style.css"
import './ProductCard.css';

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { PlusCircle } from 'lucide-react';
import { Tabs, Tab } from "@nextui-org/react";
import AllTools from './all';



export default async function MyTools() {

    const session = await getServerSession(authOptions);

    const user = session?.user || {};



  const mytools = await prisma.tools.findMany({
    where: {
        Owner: user.email || '',
    }
  })

  const allTools = await prisma.tools.findMany({
    orderBy: {
      createdAt: 'desc', // or 'desc' for descending order
    },
  });
  

  const checkStatus = (tool: any) => {
    if (new Date(tool?.paidTo) < new Date()) {
      return 'Expired';
    } else if (tool.isAccepted) {
      return 'Accepted';
    } else if (tool.isRejected) {
      return 'Rejected';
    } else {
      return 'In Review';
    }
  };
  const getStatusBadgeStyle = (tool: any) => {
    const status = checkStatus(tool);
  
    return {
      backgroundColor: getStatusColor(status),
      fontWeight: "18px",
      width: 'fit-content',
      color: 'black',
      padding: '2px 15px 2px 15px',
      borderRadius: '50px',
    };
  };

  const admins = await prisma.users.findUnique({
    where: {
        email: user.email || '',
    }
  })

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
    
    {mytools && mytools.length > 0 ? (
          <>
            <p>Click on a tool to Edit</p> <br />

            {mytools.map((tool: any) => (
              <Link key={tool.toolUrl} className="card-container" style={{ marginTop: '10px', width: '100%' }} href={"/edit/" + tool.toolUrl}>
                <div className="products">
                  <Image
                    src={tool.imageURL || ''}
                    alt={tool.toolName}
                    height={80}
                    width={80}
                    priority
                    style={{maxHeight:'80px', maxWidth:'80px'}}
                  />
                  <div className="card-content">
                    <h2 className="product-title" style={{ display: 'inline-block' }}>
                      {limitToolName(tool.toolName)}
                      {tool.isPromoted || tool.isVerified ? <Image src={"/verified.png"} style={{ minHeight: "5px", margin: '3px', display: 'inline' }} alt='' width={20} height={20} />
                        : ""}
                    </h2>
                    <p className="product-slogan">{tool.slogan}</p>
                    <span style={getStatusBadgeStyle(tool)}>
  {checkStatus(tool)}
</span>
                  </div>
                </div>
              </Link>
            ))}
          </>
        ) : (
          <div className="no-items-found">
            <Link key="create" href={'/add'}>
              <Button
                radius="full"
                style={{ width: '100%', backgroundColor: '#2589c5', color: 'white', marginBottom: '3px' }}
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


{admins?.role === "ADMIN" && (
  <AllTools allTools={allTools} mytools={mytools} />
)}

  
  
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