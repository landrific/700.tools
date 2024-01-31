import { Metadata } from "next";
import Collab from "./collab";


  export async function generateMetadata(): Promise<Metadata> {
  
    return {
      title: 'Boringlaunch', 
    description: 'Boringlaunch X 700.tools Collab',
    openGraph: {
      images: 'https://cdn.700.tools/feature.jpg',
    },
    keywords: "Services, Directories, Ai Directories, Ai Tools, Tools, Best Tools",
    }
  }
export default async function Shivam() {

    return <Collab />
  }