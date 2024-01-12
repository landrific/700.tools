import { Metadata } from "next";
import Collab from "./collab";

export const metadata: Metadata = {
    title: 'Boringlaunch', 
    description: 'Boringlaunch X 700.tools Collab',
    openGraph: {
      images: '/feature.jpg',
    },
  
  };

export default async function Shivam({ params }: { params: { id: any } }) {

    return <Collab />
  }