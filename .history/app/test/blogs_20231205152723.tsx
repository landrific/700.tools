
import prismadb from '@/lib/prismadb';
import Link from 'next/link';
import { differenceInDays, parse } from 'date-fns';

import styles from './CardLayout.module.css';

import { Chip } from "@nextui-org/react";
import formatDate from './formatDate';
import "../style.css"
import '../ProductCard.css';
import HorizontalProductCard from './HorizontalProductCard';


import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

const BlogsPage = async () => {
  
  
  const posts = await prismadb.tools.findMany({
    where: {
      isActive: true,
    }
    
  });

  // Function to check if a product is new
const isNewProduct = (createdAt: Date): boolean => {
  const daysDifference = differenceInDays(new Date(), formatDate(createdAt));
  return daysDifference < 3;
};

// Replace this with your actual data
const data: Date = new Date('2023-01-01');

// Calculate the current date
const currentDate: Date = new Date();

// Calculate the difference in milliseconds
const differenceInMilliseconds: number = currentDate.getTime() - data.getTime();

// Calculate the difference in days
const differenceInDays: number = differenceInMilliseconds / (1000 * 60 * 60 * 24);

// Check if the data is less than 3 days old
const isDataWithin3Days: boolean = differenceInDays < 3;


  return (
    <>
    <div className='w-full'>
    <div className="card-container">
    {posts.length > 0 ? (
  posts.map((product) => (
         <div className="product-card-wrapper card">

<div className="promoted-badge">
{isNewProduct(product.createdAt) ? (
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

                  {product.isPromoted ? (
                    
                      <Chip size="sm" >Ad</Chip>
                    

                  ): null}

                  <div>
                  </div>


                  </div>

            <div className="products">
            <img
              src={product.imageURL+""}
              alt={product.toolName}
              height={80}
              width={80}
            />
            <div className="card-content">
            {isDataWithin3Days ? (
        <p>Data is less than 3 days old</p>
      ) : (
        <p>Data is more than 3 days old</p>
      )}
              <h2 className="product-title">{product.toolName} {isNewProduct(product.createdAt) ? "yes" : "no"} </h2>
              {product.twitter ? (
                <div className="flex gap-4">
                  <Chip
                    variant="flat"

                    size="sm"
                  >

                    <Link href={"https://x.com/" + product.twitter} target="_blank" > @{product.twitter} </Link>
                  </Chip>

                </div>

              ) : null
              }
              <p className="product-slogan">{product.slogan}</p>

            </div>
          </div>


         </div>
))
) : (
  <div className="no-items-found">

    <img src="/nop.png" height={320} width={320} />
  </div>
)}

       </div>

  

    </div>

    </>
  );
};

export default BlogsPage;
