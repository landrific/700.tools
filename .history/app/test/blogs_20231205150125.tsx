
import prismadb from '@/lib/prismadb';
import Link from 'next/link';
import { differenceInDays, parse } from 'date-fns';

import styles from './CardLayout.module.css';

import { Chip } from "@nextui-org/react";
import formatDate from './formatDate';

import HorizontalProductCard from './HorizontalProductCard';


import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

const BlogsPage = async () => {
  
  
  const posts = await prismadb.tools.findMany({
    orderBy: {
      createdAt: 'desc',
    },
    
  });

  

  return (
    <>
    <div className='w-full'>
    <div className="card-container">
         
         <div className="product-card-wrapper card">
           <Alert>
             <RocketIcon className="w-4 h-4" />
             <AlertTitle>Heads up!</AlertTitle>
             <AlertDescription>
               {spots_left > 0 ? <>
                 <span className="green-dot"></span>
               </> : <>
                 <span className="red-dot"></span>
               </>
               }
               

               <span className="styled-text">Only {spots_left >= 0 ? spots_left : "0"} Spots Remaining</span>
               <br />
               Your Access to the Ultimate List of 700 Tools. <br />
               Hand-Selected and Human-Maintained. <p />
             </AlertDescription>
           </Alert>


         </div>


         
<div className="product-card-wrapper card">
          
<Alert style={{paddingTop:'50px'}}>
             hhh


</Alert>
         </div>


       </div>

    <div className="cardContainer">
    <HorizontalProductCard
        imageUrl="https://files.edgestore.dev/dj91o4gftcadelix/myPublicImages/_public/post/3f8d7e9b-83d5-43c7-b24d-e7873c2df4c3.gif"
        productName="Example Product"
        price={19.99}
      />
        <HorizontalProductCard
        imageUrl="https://files.edgestore.dev/dj91o4gftcadelix/myPublicImages/_public/post/3f8d7e9b-83d5-43c7-b24d-e7873c2df4c3.gif"
        productName="Example Product"
        price={19.99}
      />
        {/* Add more product cards as needed */}
      </div>

    </div>

    </>
  );
};

export default BlogsPage;
