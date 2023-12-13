
import prisma from '@/src/lib/prisma';
import Link from 'next/link';
import { differenceInDays, parse } from 'date-fns';
import React from 'react';
import styles from './CardLayout.module.css';
import Image from 'next/image';
import { Chip } from "@nextui-org/react";
import formatDate from './formatDate';
import "./style.css"
import './ProductCard.css';

import { AppSub } from "./modal";



const BlogsPage = async () => {
  
  
  const posts = await prisma.tools.findMany({
    where: {
      isAccepted: true,
    }
    
  });

// Function to check if a product is new
const isNewProduct = (createdAt: Date): boolean => {
  const currentDate = new Date();
  const differenceInMilliseconds = currentDate.getTime() - createdAt.getTime();
  const differenceInDays = differenceInMilliseconds / (1000 * 60 * 60 * 24);
  return differenceInDays < 3;
};

// Shuffle all posts randomly
const shuffledPosts = [...posts].sort(() => Math.random() - 0.5);

const sortedPosts = shuffledPosts.sort((a, b) => {
  if (a.isPromoted && !b.isPromoted) {
    return -1; // Promoted items come first
  } else if (!a.isPromoted && b.isPromoted) {
    return 1; // Promoted items come first
  } else if (!isNewProduct(a.createdAt) && isNewProduct(b.createdAt)) {
    return 1; // Non-new items come after new items
  } else if (isNewProduct(a.createdAt) && !isNewProduct(b.createdAt)) {
    return -1; // New items come first
  } else {
    return 0; // No change in order
  }
});

const XTWT = (
  <svg className="fill-current" height="20" viewBox="0 0 1200 1227" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z"></path></svg>
  
);

const MAX_ITEMS = 700; // Maximum number of items to display


const limitedPosts = sortedPosts.slice(0, MAX_ITEMS);

 // Function to convert HTML to plain text
 const htmlToText = (html: string) => {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent || '';
};

// Function to truncate text to the first four words
const truncateText = (text: string, length: number) => {
  const words = text.split(' ');
  const truncated = words.slice(0, length).join(' ');
  return words.length > length ? `${truncated} ..` : truncated;
};

  return (
    <>
    <div className='w-full'>
    

    <div className="card-container">
    
    {limitedPosts.length > 0 ? (
            limitedPosts.map((product) => (
      <Link className="product-card-wrapper card" key={product.id} href={`/${product.toolUrl}`}>
        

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
              src={product.imageURL}
              alt={product.toolName}
              height={80}
              width={80}
            />
            <div className="card-content">
            
              <h2 className="product-title">{product.toolName}</h2>
              
              {product.slogan ? (
        <p className="product-slogan">{product.slogan}</p>
      ) : (
        <p className="product-description">
          {truncateText(htmlToText(product.description || ''), 4)}
        </p>
      )}

            </div>
          </div>


         </Link>
         ))
         ) : (
  <div className="no-items-found">

    <Image src="/nop.png" alt='no-product' height={320} width={320} />
  </div>
)}

       </div>

  

    </div>

    </>
  );
};

export default BlogsPage;
