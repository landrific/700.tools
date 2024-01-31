import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  
  return {
    title: 'Newsletter', 
    description: 'Newsletter Page for users',
  openGraph: {
    images: 'https://cdn.700.tools/feature.jpg',
  },
  keywords: "Services, Directories, Ai Directories, Ai Tools, Tools, Best Tools",
  }
}

const Home: React.FC = () => {


  return (
    <>
    
    test
    </>
  );
};

export default Home;
