"use client";

import Image from "next/image";
import Link from "next/link"
import { allPosts } from "contentlayer/generated"
import { format, parseISO } from "date-fns"
import { ArrowRightIcon } from "lucide-react"
import { NewspaperIcon } from "lucide-react"
import React, { useState } from 'react';

import "./style.css"
import './ProductCard.css';


import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/card"



import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button} from "@nextui-org/react";




const products = [
  {
    id: 1,
    name: 'Landrific Ai',
    type: 'Shopify App',
    slogan: 'Sell digital products with 0% fee',
    image: '/logo.png',
  },
  {
    id: 2,
    name: 'Landrific Ai',
    type: 'SaaS',
    slogan: 'get you gpt',
    image:
      'https://cdn.1000.tools/storage/logos/2dtmhfN4NJbHCX7QYcKhMg796CErAVFpzUULH9Uh.png?width=256',
  },
];


export default function Home() {

  const [selectedKeys, setSelectedKeys] = React.useState(new Set(["text"]));

  const selectedValue = React.useMemo(
    () => Array.from(selectedKeys).join(", ").replaceAll("_", " "),
    [selectedKeys]
  );

  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All');

  const handleSearch = (event: any) => {
    setSearchTerm(event.target.value);
  };

  const handleToggleFilters = () => {
    setShowFilters(!showFilters);
  };

  const handleFilterChange = (value: any) => {
    setSelectedFilter(value);
    setShowFilters(false); // Close the dropdown when an option is selected
  };

  const filteredProducts = products.filter(
    (product) =>
      (selectedFilter === 'All' || product.type === selectedFilter) &&
      (product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.slogan.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.type.toLowerCase().includes(searchTerm.toLowerCase()))
  );


  const filterOptions = [
    { value: 'All', label: 'All' },
    { value: 'Products', label: 'Products', icon: '/logo.png' },
    { value: 'SaaS', label: 'SaaS', icon: 'saas-icon.png' },
    { value: 'App', label: 'App', icon: 'app-icon.png' },
    { value: 'Shopify', label: 'Shopify', icon: 'shopify-icon.png' },
    // Add more options as needed
  ];
  return (
    <>
    <div>
  

    <div className="text-container">
      <span className="green-dot"></span>
      <span className="styled-text">Only 600 Spots Remaining</span>
      <br/>
      Your Access to the Ultimate List of 600 Tools. <br/>
      Hand-Selected and Human-Maintained. <p/>

      <div className="button-container space-x-2">
  <a className="button create" href="/tools/create">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="icon">
      <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z"></path>
    </svg>
    <span className="text">Submit tool</span>
  </a>
  <a className="button subscribe-button" href="subscribe-link">
    <svg xmlns="http://w3.org/2000/svg" className="icon" height="1em" viewBox="0 0 512 512">
      <path d="M64 112c-8.8 0-16 7.2-16 16v22.1L220.5 291.7c20.7 17 50.4 17 71.1 0L464 150.1V128c0-8.8-7.2-16-16-16H64zM48 212.2V384c0 8.8 7.2 16 16 16H448c8.8 0 16-7.2 16-16V212.2L322 328.8c-38.4 31.5-93.7 31.5-132 0L48 212.2zM0 128C0 92.7 28.7 64 64 64H448c35.3 0 64 28.7 64 64V384c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V128z" />
    </svg>
    <span className="text">Subscribe</span>
  </a>
</div>

    </div>

    

<div>
<div className="search-bar">
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={handleSearch}
        />
        <button className="filter-button" onClick={handleToggleFilters}>
          Filters
        </button>
      </div>

      
   
      

 {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Link key={product.id} href={`/${product.id}`}>
              <div className="product-card">
                <img
                  src={product.image}
                  alt="Product Image"
                  height={50}
                  width={50}
                />
                <div className="card-content">
                  <h2 className="product-title">{product.name}</h2>
                  <p className="product-slogan">{product.slogan}</p>
                </div>
              </div>
            </Link>
         ))
         ) : (
          <div className="no-items-found">
          <p>No items found</p>
          
        </div>
         )}
      </div>
    
    
   

      {allPosts.map((post) => (

        
        <article key={post._id} className="mb-12">
          <Card>
            {post.image && (
              <div className="relative h-60 w-full">
                <Link href={post.slug}>
                  <Image
                    className="m-0 w-full rounded-t-lg object-cover"
                    src={post.image}
                    alt={post.title}
                    fill
                  />
                </Link>
              </div>
            )}
            <CardHeader>
              <CardTitle className="m-0">
                <Link href={post.slug} className="no-underline">
                  {post.title}
                </Link>
              </CardTitle>
              <CardDescription className="space-x-1 text-xs">
                <span>{format(parseISO(post.date), "MMMM dd, yyyy")}</span>
                <span>{` • `}</span>
                <span>{post.readingTime.text}</span>
                <span>{` • `}</span>
                <span>
                  <Link
                    href={`/categories/${encodeURIComponent(
                      post.category.toLowerCase()
                    )}`}
                    className="underline underline-offset-2"
                  >
                    {post.category}
                  </Link>
                </span>
              </CardDescription>
            </CardHeader>
            {post.description && <CardContent>{post.description}</CardContent>}
            <CardFooter>
              <Link
                href={post.slug}
                className="inline-flex items-center space-x-2 rounded-lg bg-blue-700 px-3 py-2 text-center text-sm font-medium text-white no-underline hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
              >
                <span>Read more</span>
                <ArrowRightIcon className="h-5 w-5" />
              </Link>
            </CardFooter>
          </Card>
        </article>
      ))}
    </div>

    </>
  )
}
