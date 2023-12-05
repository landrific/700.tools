"use client"

import React, { useState, useEffect } from 'react';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchTools = async () => {
      try {
        const posts = await prisma.tools.findMany({
          where: {
            isActive: true,
          },
        });

        setProducts(posts);
      } catch (error) {
        console.error('Error fetching tools:', error);
      }
    };

    fetchTools();
  }, []); // Run once on component mount

  return (
    <div>
      <h1>Products Data</h1>
      <p>Total Products: {products.length}</p>
      {products.map((product) => (
        <div key={product.id}>
          <h2>{product.toolName}</h2>
          <p>{product.slogan}</p>
          <img src={product.imageURL} alt={product.toolName} style={{ width: '100px', height: '100px' }} />
          {/* Render other properties as needed */}
        </div>
      ))}
    </div>
  );
}
