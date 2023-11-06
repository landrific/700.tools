import React from "react";
import {Card, CardHeader, CardBody, CardFooter, Divider, Link, Image} from "@nextui-org/react";

export default function App() {
  return (
    <Card className="max-w-[33%]">
      <CardHeader className="flex gap-3">
        <div style={{width: '80px', height: '70px',borderRadius: '10px', backgroundColor: 'red'}} >
        <Image
          alt="nextui logo"
          height={70}
          radius="sm"
          src="/logo.png"
          width={70}
        />
        </div>
        <div className="flex flex-col">
          <p className="text-md">NextUI</p>
          <p className="text-small text-default-500">nextui.org</p>
        </div>
      </CardHeader>
      <Divider/>
      <CardBody>
        <p>Make beautiful websites regardless of your design experience.</p>
      </CardBody>
      <Divider/>
      
    </Card>
  );
}
