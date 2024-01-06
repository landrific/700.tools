import { Card, CardHeader, CardBody,CardFooter, Image } from "@nextui-org/react";
import './style.css'
import Link from "next/link";

interface Props {
  ads: any[];
}

export default function ADS({ ads }: Props) {
  return (
    <div className="grid-container">
    {ads.map((ad, index) => (
        <Link href={ad.toolUrl} key={index}>
      <Card shadow="sm"  isPressable onPress={() => console.log("ad pressed")}>
        <CardBody style={{minHeight:'185', maxHeight:'185'}} className="overflow-visible p-0">
          <Image
            shadow="sm"
            radius="lg"
            width="100%"
            alt={ad.toolName}
            
            src={ad.imageURL}
          />
        </CardBody>
        <CardFooter className="text-small justify-between">
          <b>{ad.toolName}</b>
          <p className="text-default-500">Ad</p>
        </CardFooter>
      </Card>
      </Link>
    ))}
  </div>
  );
}
