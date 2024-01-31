"use client";

import { Card, CardHeader, CardBody,CardFooter, Image } from "@nextui-org/react";
import './style.css'
import Link from "next/link";

interface Props {
  ads: any[];
}

export default function ADS({ ads }: Props) {
  return (
    <div className="justify-center grid-container" >
    {ads.map((ad, index) => (
        <Link style={{maxWidth:'160px', minWidth:'160px'}} href={ad.toolUrl} key={index}>
      <Card shadow="sm"  isPressable onPress={() => console.log("ad pressed")}>
        <CardBody style={{minHeight:'185', maxHeight:'185'}} className="p-0 overflow-visible">
          <Image
            shadow="sm"
            radius="lg"
            width="100%"
            alt={ad.toolName}
            
            src={ad.logos}
          />
        </CardBody>
        <CardFooter className="justify-between text-small">
          <b>{ad.toolName}</b>
          <p className="text-default-500">Ad</p>
        </CardFooter>
      </Card>
      </Link>
    ))}
  </div>
  );
}
