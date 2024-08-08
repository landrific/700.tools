"use client";

import React from 'react';
import './cards.css';
import Link from 'next/link';
import {Card, CardHeader, CardBody, CardFooter, Avatar, Button, Chip, Spinner} from "@nextui-org/react";
import Image from 'next/image';
import axios from 'axios';
import { Metadata } from 'next';

interface Props {
  toolName: any;
  toolUrl: any;
  slogan: any;
 
  logos: any;
  website: any;
  twitter: any;
  isPromoted: any;
  isVerified: any;
  isClicked: any;
  isNew: any;
}



export async function generateMetadata(props: Props): Promise<Metadata> {
  
  return {
    title: props.toolName,
    description: props.slogan,
    openGraph: {
      images: props.logos || 'https://cdn.700.tools/feature.jpg',
    },
  keywords: "Services, Directories, Ai Directories, Ai Tools, Tools, Best Tools",
  }
}


const ToolCard = ({ toolName,toolUrl, slogan, logos, website, twitter, isPromoted, isVerified, isNew, isClicked } : Props) => {

  const handleClicks = async (toolUrl: any) => {

    const Tool = {
 
      toolUrl,    
      
    };
 
    try {
     const res = await axios.put(`/api/tools`, Tool);
 
      
    } catch (error) {
    
    }
    
  };
  
  return (
    <div >
      <Link target={isPromoted && "_blank" } onClick={() => handleClicks(toolUrl)} href={isPromoted ? "https://"+website+"?ref=700.tools" : "/"+toolUrl} >
      <Card className={"card"}>
      <CardHeader className="justify-between">
        <div className="flex gap-5">
          <Image src={logos} alt={toolName} width={60} height={60} style={{borderRadius:'50px'}} />
          <div className="flex flex-col items-start justify-center gap-1">
          <h4 className="font-semibold leading-none text-small text-default-600">
            {toolName}
            {isVerified ? (
                                  <Image
                                    src={"/verified.png"}
                                    style={{
                                      minHeight: "5px",
                                      margin: "2px",
                                      display: "inline",
                                    }}
                                    alt=""
                                    width={20}
                                    height={20}
                                  />
                                ) : (
                                  ""
                                )}
    </h4>
            <h5 className="tracking-tight text-small ">{twitter && ('@'+twitter)}</h5>
          </div>
        </div>
        

      
  {isPromoted ? (
    <Chip size="sm">Ad</Chip>
  ) : null}
{isClicked && (
  
  <Spinner />
)}

      </CardHeader>
      <CardBody className="text-small">
        
        {slogan}
        
        
      </CardBody>
      <CardFooter className="gap-3">
        
        <div className="flex gap-1">
        {isNew ? (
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
        </div>
      </CardFooter>
    </Card>
    </Link>
    </div>


  );
};

export default ToolCard;
