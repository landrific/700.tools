"use client";

import Image from "next/image";
import Link from "next/link"
import prismadb from '@/lib/prismadb';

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
import "../style.css"
import '../ProductCard.css';
import { Inter as FontSans } from "next/font/google"

import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure, Checkbox, Input } from "@nextui-org/react";
import {Select, SelectItem} from "@nextui-org/react";


import { SignUpFormReact } from "@/components/newsletter";

import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem} from "@nextui-org/react";

import { differenceInDays, parse } from 'date-fns';
import { getServerSession } from 'next-auth'



// Function to shuffle an array
function shuffleArray(array: any) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export default function Home() {
  

  const { isOpen, onOpen, onClose } = useDisclosure();

  const [products, setProducts] = React.useState([]);
  useEffect(() => {
    const fetchTools = async () => {
      try {
        const posts = await prismadb.tools.findMany({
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
    setSearchTerm(''); // Clear the search term when a filter is selected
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


 
const spots_left = 700 - finalProducts.length;

const [selectedKeys, setSelectedKeys] = React.useState(new Set([]));

const selectedValue = React.useMemo(
  () => Array.from(selectedKeys).join(", ").replaceAll("_", " "),
  [selectedKeys]
);
  
  return (
    <>
    
  

      <div style={{width:'100%'}}>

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
              <div className="space-x-2">
                <Link href="/create">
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
        <input
          type="text"
          placeholder="Search..."
         
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>


        <div className="card-container">


        <div>
      <h1>Products Data</h1>
      {products.map((product) => (
        <div key={product.id}>
          <h2>{product.toolName}</h2>
          <p>{product.slogan}</p>
          <img src={product.imageURL} alt={product.toolName} style={{ width: '100px', height: '100px' }} />
          {/* Render other properties as needed */}
        </div>
      ))}
    </div>

        </div>





      </div>

    </>
  )
}
