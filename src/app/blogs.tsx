
import prisma from '@/src/lib/prisma';
import Link from 'next/link';

import Image from 'next/image';
import { Chip } from "@nextui-org/react";

import "./style.css"
import './ProductCard.css';


export default async function BlogsPage() {
  
 
  
  const posts = await prisma.tools.findMany({
    where: {
      isAccepted: true,
      subscriptions: {
        some: {
          renewsAt: {
            gte: new Date(), // Filter for dates greater than or equal to the current date
          },
        },
      },
    },
    include: {
      subscriptions: true, // Include subscription details in the result
    },
    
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

// Function to filter posts based on search query
const handleSearch = (event:any) => {
  const searchQuery = event.target.value.toLowerCase();

  const filteredPosts = posts.filter((product) => {
    return (
      product.toolName.toLowerCase().includes(searchQuery) ||
      (product.twitter && product.twitter.toLowerCase().includes(searchQuery)) ||
      product.slogan?.toLowerCase().includes(searchQuery)
    );
  });



const XTWT = (
  <svg className="fill-current" height="20" viewBox="0 0 1200 1227" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z"></path></svg>
  
);

  return (
    <>
    <div className='w-full'>
    
    <div>
          {/* Add the search input */}
          <input
            type="text"
            placeholder="Search..."
            onChange={handleSearch}
            className="search-input"
          />
        </div>


    <div id="card-container" className="card-container">
          {sortedPosts.length > 0 ? (
            sortedPosts.map((product) => (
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
                          <Image
                            src={product.imageURL}
                            alt={product.toolUrl}
                            height={80}
                            width={80}
                          />
                          <div className="card-content">
                          
                            <h2 className="product-title">{product.toolName}</h2>
                            {product.twitter ? (
                              <div className="flex gap-4">
                                <Chip
                                  variant="flat"
              
                                  size="sm"
                                >
              
                                  <Link href={"https://x.com/" + product.twitter} target="_blank" >@{product.twitter} </Link>
                                </Chip>
              
                              </div>
              
                            ) : null
                            }
                            <p className="product-slogan">{product.slogan}</p>
              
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

}
