import { Metadata } from "next";
import Collab from "./collab";

export const metadata: Metadata = {
    title: 'Boringlaunch', 
    description: 'Boringlaunch X 700.tools Collab',
    openGraph: {
      images: 'https://cdn.700.tools/feature.jpg',
    },
  
  };

export default async function Shivam() {

    return <Collab />
  }