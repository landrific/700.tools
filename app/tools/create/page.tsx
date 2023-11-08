"use client"

import React from "react";
import {Button, Input} from "@nextui-org/react";
import { useState } from "react";
import prismadb from "@/lib/prismadb";

export default function App() {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imageURL, setImageURL] = useState<string | undefined>(undefined);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      setSelectedFile(file);

      // Create a URL for the selected image to display it
      const imageUrl = URL.createObjectURL(file);
      setImageURL(imageUrl);
    }
  };

  const handleButtonClick = async () => {
    try {
      const user = await prismadb.user.findUnique({
        where: { id: "111" },
      });
  
      if (user) {
        await prismadb.user.update({
          where: { id: "111" },
          data: { name: "9999", email: "888", toolName: "lan" },
        });
      } else {
        await prismadb.user.create({
          data: { name: "tt", email: "iii", toolName: "lan" },
        });
      }
  
      alert('Success: Data updated or created.');
    } catch (error) {
      console.error('Error:', error);
      alert('Error: Something went wrong. Please check the console for details.');
    }
  };
  

 
  return (
    <div className="flex flex-col gap-4" > 
        <div className="flex flex-wrap w-full gap-4 mb-6 mm md:mb-0 md:flex-nowrap" style={{ justifyContent: 'center', alignItems: 'center', height: '50px', marginTop: '20px', marginBottom: '30px'}}>
       
        

        
       
      {imageURL ? (
        <img
        height={150} width={80}
        onClick={() => document.getElementById('file-input')?.click()}
          src={imageURL}
          alt="Selected Image"
          style={{ width: '90px', height: '90px', objectFit: 'cover', borderRadius: '15px' }}
        />
      ) : (
        <img
        height={80} width={80}
        onClick={() => document.getElementById('file-input')?.click()}
          src="https://cdn.700.tools/700.jpg" // Replace with the path to your default image
          alt="Default Image"
          style={{ width: '90px', height: '90px', objectFit: 'cover', marginTop: '8px', borderRadius: '15px' }}
        />
      )}
      
      <input
        type="file"
        id="file-input"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
        hidden
      />
      
  
        
        
      </div>

      <div className="flex flex-wrap w-full gap-4 mb-6 md:mb-0 md:flex-nowrap">
        <Input
          type="text"
          label="Tool Name"
          isRequired
          placeholder="700 Tools"
          
          
        />
         <Input
          type="text"
          label="Short Description"
          isRequired
          placeholder="700 Tools: Founder tool showcase."
          
          
        />
        
        <Input
          type="text"
          label="Twitter/X"
          isRequired
          placeholder="landrific"
          
          startContent={
            <div className="flex items-center pointer-events-none">
              <span className="text-default-400 text-small">@</span>
            </div>
          }
          
        />
        
      </div>

      <div className="flex flex-wrap w-full gap-4 mb-6 md:mb-0 md:flex-nowrap">
       
      <Input
          type="text"
          label="Plan Name"
          placeholder="Premium"
          
          
          isRequired
          
        />

        <Input
          type="number"
          label="Price"
          placeholder="0.00"
          
          description="Minimum Price per Month, or 0 for Freemium"
          isRequired
          startContent={
            <div className="flex items-center pointer-events-none">
              <span className="text-default-400 text-small">$</span>
            </div>
          }
        />
        <Input
          type="url"
          label="Website"
          placeholder="700.tools"
          isRequired
          
          startContent={
            <div className="flex items-center pointer-events-none">
              <span className="text-default-400 text-small">https://</span> 
            </div>
          }
        />
      </div>
      <Button onClick={handleButtonClick}>Create</Button>
    </div>  
  );
}
