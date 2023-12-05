"use client"

import React, { useState, useEffect } from 'react';
import prismadb from '@/lib/prismadb';
import Link from 'next/link';
import { differenceInDays } from 'date-fns';
import { Chip, Input } from '@nextui-org/react';
import { Search } from 'lucide-react';

import styles from './CardLayout.module.css';
import formatDate from './formatDate';
import '../style.css';
import '../ProductCard.css';
import HorizontalProductCard from './HorizontalProductCard';
import { AppSub } from './modal';

const BlogsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const response = await prismadb.tools.findMany({
        where: {
          isAccepted: true,
        },
      });
      setPosts(response);
    };

    fetchPosts();
  }, []);

  const handleSearchInputChange = (value: string) => {
    setSearchQuery(value);
  };

  const isNewProduct = (createdAt: Date): boolean => {
    const currentDate = new Date();
    const differenceInMilliseconds = currentDate.getTime() - createdAt.getTime();
    const differenceInDays = differenceInMilliseconds / (1000 * 60 * 60 * 24);
    return differenceInDays < 3;
  };

  const shuffledPosts = [...posts].sort(() => Math.random() - 0.5);

  const sortedPosts = shuffledPosts.sort((a, b) => {
    if (a.isPromoted && !b.isPromoted) {
      return -1;
    } else if (!a.isPromoted && b.isPromoted) {
      return 1;
    } else if (!isNewProduct(a.createdAt) && isNewProduct(b.createdAt)) {
      return 1;
    } else if (isNewProduct(a.createdAt) && !isNewProduct(b.createdAt)) {
      return -1;
    } else {
      return 0;
    }
  });

  const filteredPosts = sortedPosts.filter((post) =>
    post.toolName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="w-full">
        <AppSub onChange={handleSearchInputChange} />

        <div className="card-container">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((product) => (
              <div key={product.id} className="product-card-wrapper card">
                <div className="promoted-badge">
                  {isNewProduct(product.createdAt) ? (
                    <Chip
                      size="sm"
                      variant="shadow"
                      classNames={{
                        base:
                          'bg-gradient-to-br from-indigo-500 to-pink-500 border-small border-white/50 shadow-pink-500/30',
                        content: 'drop-shadow shadow-black text-white',
                      }}
                    >
                      New
                    </Chip>
                  ) : null}

                  {product.isPromoted ? <Chip size="sm">Ad</Chip> : null}

                  <div></div>
                </div>

                <div className="products">
                  <img src={product.imageURL + ''} alt={product.toolName} height={80} width={80} />
                  <div className="card-content">
                    <h2 className="product-title">{product.toolName}</h2>
                    {product.twitter ? (
                      <div className="flex gap-4">
                        <Chip variant="flat" size="sm">
                          <Link href={'https://x.com/' + product.twitter} target="_blank">
                            @{product.twitter}
                          </Link>
                        </Chip>
                      </div>
                    ) : null}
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
