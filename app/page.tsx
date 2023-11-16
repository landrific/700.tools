"use client";

import Image from "next/image";
import Link from "next/link"

import { Label } from "@/components/ui/label"
import React, { useState, useEffect } from 'react';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

import { Badge } from "@/components/ui/badge"

import { EnvelopeClosedIcon, EnvelopeOpenIcon } from "@radix-ui/react-icons"

import {Card, CardBody} from "@nextui-org/react";
import { PhoneIcon, AddIcon, WarningIcon, EmailIcon } from '@chakra-ui/icons'

import { Chip } from "@nextui-org/react";

import { RocketIcon } from "@radix-ui/react-icons"
import "./style.css"
import './ProductCard.css';
import { Inter as FontSans } from "next/font/google"

import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure, Checkbox, Input } from "@nextui-org/react";
import {Select, SelectItem} from "@nextui-org/react";


import { SignUpFormReact } from "@/components/newsletter";

import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem} from "@nextui-org/react";


import { getServerSession } from 'next-auth'
import { authOptions } from './api/auth/[...nextauth]/route'

const products = [
  {
    id: 1,
    name: 'Landrific Ai',
    type: 'Shopify App',
    promoted: 'yes',
    slogan: 'Sell digital products with 0% fee',
    image: '/logo.png',
    twitter: "isma",
    date: "02/11/2023",
  },
  {
    id: 2,
    name: 'Landrific Ai',
    type: 'SaaS',
    promoted: 'no',
    slogan: 'get you gpt',
    date: "03/11/2023",
    image:
      'https://cdn.1000.tools/storage/logos/2dtmhfN4NJbHCX7QYcKhMg796CErAVFpzUULH9Uh.png?width=256',
  },
  {
    id: 5,
    name: '5',
    type: 'SaaS',
    promoted: 'no',
    slogan: 'get you gpt',
    date: "25/09/2023", // A newer date
    image:
      'https://cdn.1000.tools/storage/logos/2dtmhfN4NJbHCX7QYcKhMg796CErAVFpzUULH9Uh.png?width=256',
  },
  {
    id: 3,
    name: '3',
    type: 'SaaS',
    promoted: 'no',
    slogan: 'get you gpt',
    date: "29/10/2023",
    image:
      'https://cdn.1000.tools/storage/logos/2dtmhfN4NJbHCX7QYcKhMg796CErAVFpzUULH9Uh.png?width=256',
  },
  

  {
    id: 4,
    name: 'lakhr',
    type: 'SaaS',
    promoted: 'yes',
    slogan: 'get you gpt',
    date: "29/10/2023",
    image:
      'https://cdn.1000.tools/storage/logos/2dtmhfN4NJbHCX7QYcKhMg796CErAVFpzUULH9Uh.png?width=256',
  },
];


export default function Home() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const result = await getServerSession(authOptions);
        setSession(result);
        
      } catch (error) {
        // Handle errors here
        console.error('Error fetching session:', error);
      }
    };

    fetchSession();
  }, []);

  const { isOpen, onOpen, onClose } = useDisclosure();

  const user = session?.user || {};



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

  const [Loading, setLoading] = useState(false);


  const handleClick = () => {
    setLoading(true);

    // Simulate an asynchronous operation (e.g., an API call)
    setTimeout(() => {
      setLoading(false);
    }, 20000); // Replace this with your actual async operation
  };

  const [isLoading2, setIsLoading2] = useState(false);

  const handleClick2 = () => {
    setIsLoading2(true);

    // Simulate an asynchronous operation (e.g., an API call)
    setTimeout(() => {
      setIsLoading2(false);
    }, 30000); // Replace this with your actual async operation
  };

  const promotedProducts = products.filter((product) => product.promoted === 'yes');
  const nonPromotedProducts = products.filter((product) => product.promoted !== 'yes');



  // Sort promotedProducts so that newer dates come first, and then sort them by date
  promotedProducts.sort((a, b) => {
    const dateA = new Date(a.date?.split('/').reverse().join('/'));
    const dateB = new Date(b.date?.split('/').reverse().join('/'));

    if (dateA > dateB) {
      return -1; // Sort newer dates first
    } else if (dateA < dateB) {
      return 1;
    } else {
      return 0; // Dates are equal, no change in order
    }
  });




  // Sort promotedProducts so that newer dates come first, and then sort them by date
  nonPromotedProducts.sort((a, b) => {
    const dateA = new Date(a.date?.split('/').reverse().join('/'));
    const dateB = new Date(b.date?.split('/').reverse().join('/'));

    if (dateA > dateB) {
      return -1; // Sort newer dates first
    } else if (dateA < dateB) {
      return 1;
    } else {
      return 0; // Dates are equal, no change in order
    }
  });

  // Combine promoted and non-promoted products
  const sortedProducts = [...promotedProducts, ...nonPromotedProducts];

  const filteredProducts = sortedProducts.filter((product) => {
    const filterMatch =
      selectedFilter === 'All' || product.type === selectedFilter;

    const searchMatch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.slogan.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.type.toLowerCase().includes(searchTerm.toLowerCase());
      
      

    return filterMatch && searchMatch;
  });

  const filterOptions = [
    { value: 'All', label: 'All' },
    { value: 'Products', label: 'Products', icon: '/logo.png' },
    { value: 'SaaS', label: 'SaaS', icon: 'saas-icon.png' },
    { value: 'App', label: 'App', icon: 'app-icon.png' },
    { value: 'Shopify', label: 'Shopify', icon: 'shopify-icon.png' },
    // Add more options as needed
  ];

 
const spots_left = 10 - sortedProducts.length;

const [selectedKeys, setSelectedKeys] = React.useState(new Set([]));

const selectedValue = React.useMemo(
  () => Array.from(selectedKeys).join(", ").replaceAll("_", " "),
  [selectedKeys]
);
  
  return (
    <>
    
   {session.user.name}

      <div>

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
            <Alert >

              <div className="space-x-2">
                <Link href={`/create`}>
                  <Button
                    radius="full"
                    style={{ backgroundColor: '#2589c5', color: 'white' }}

                    onClick={handleClick}

                  >
                    <AddIcon boxSize={10} />Submit Tool
                  </Button>
                </Link>


                <Button onPress={onOpen}
                  radius="full"

                  style={{ backgroundColor: '#2589c5', color: 'white' }}

                  onClick={handleClick2}

                >
                  <EmailIcon boxSize={10} />Subscribe
                </Button>

                

              <Modal
                backdrop="blur" isOpen={isOpen} onClose={onClose}
                placement="top-center"
              >
                <ModalContent>
                  {(onClose) => (
                    <>
                      <ModalHeader>Discover More, Subscribe Now</ModalHeader>
                      <ModalBody style={{ marginBottom: '10px' }}>

                        <SignUpFormReact />
                      </ModalBody>

                    </>
                  )}
                </ModalContent>
              </Modal>

</div>


            </Alert>
          </div>

        </div>




        <div className="search-bar">

          <Input
            type="text"
            placeholder="Search..."
            endContent={<>
<Dropdown>
      <DropdownTrigger>
      <div
              className="App image-drop-zone"
             
              style={{ width: '80px', height: '40px', border: '1.5px dashed #ccc',marginTop:'5px', position: 'relative' }}
            >
              <p className="capitalize" style={{position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} >
              {selectedValue ? selectedKeys : "Filters"}</p>
              </div>
      </DropdownTrigger>
      <DropdownMenu 
        aria-label="Filters"
        variant="flat"
        disallowEmptySelection={false}
        closeOnSelect={false}
        selectionMode="single"
        selectedKeys={selectedKeys}
        onSelectionChange={setSelectedKeys}
        
      >


<DropdownItem key="text">Text</DropdownItem>
        <DropdownItem key="number">Number</DropdownItem>
        <DropdownItem key="date">Date</DropdownItem>
        <DropdownItem key="single_date">Single Date</DropdownItem>
        <DropdownItem key="iteration">Iteration</DropdownItem>
      </DropdownMenu>
    </Dropdown>

              
             
      
      
                    </>}
            value={searchTerm}
            onChange={handleSearch}
          />

        </div>


        <div className="card-container">


          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <Link className="card" key={product.id} href={`/${product.id}`}>
                <div className="product-card-wrapper">

                  {product.promoted === 'yes' ? (
                    <div className="promoted-badge">
                      <Badge>Promoted</Badge>
                    </div>
                  ) : (
                    <div className="promoted-badge">
                      <Chip
                        variant="shadow"
                        classNames={{
                          base: "bg-gradient-to-br from-indigo-500 to-pink-500 border-small border-white/50 shadow-pink-500/30",
                          content: "drop-shadow shadow-black text-white",
                        }}
                      >
                        New
                      </Chip>
                    </div>
                  )}

                  <div>



                  </div>



                  <div className="products">
                    <img
                      src={product.image}
                      alt={product.name}
                      height={80}
                      width={80}
                    />
                    <div className="card-content">
                      <h2 className="product-title">{product.name}</h2>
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
              </Link>
            ))
          ) : (
            <div className="no-items-found">

              <img src="/nop.png" height={320} width={320} />
            </div>
          )}

        </div>





      </div>

    </>
  )
}
