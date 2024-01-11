import { Metadata } from "next";
import Shivam from "./collab";

export const metadata: Metadata = {
    title: 'Boringlaunch', 
    description: 'Boringlaunch X 700.tools Collab',
    openGraph: {
      images: 'https://cdn.700.tools/feature.jpg',
    },
  
  };

export default async function checkSubscription({ params }: { params: { id: any } }) {

    return <Shivam />
  }