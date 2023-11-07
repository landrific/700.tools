"use client"

import React from "react";
import {Input} from "@nextui-org/react";
import { useState } from "react";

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

  return (
    <div className="flex flex-col gap-4" >
        <div className="flex w-full flex-wrap md:flex-nowrap mb-6 md:mb-0 gap-4" style={{ justifyContent: 'center', alignItems: 'center', height: '50px', marginTop: '20px', marginBottom: '30px'}}>
       
        

        
       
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

      <div className="flex w-full flex-wrap md:flex-nowrap mb-6 md:mb-0 gap-4">
        <Input
          type="text"
          label="Tool Name"
          isRequired
          placeholder="700 Tools"
          labelPlacement="outside"
          
        />
         <Input
          type="text"
          label="Short Description"
          isRequired
          placeholder="700 Tools"
          labelPlacement="outside"
          
        />
        
        <Input
          type="text"
          label="Twitter/X"
          isRequired
          placeholder="landrific"
          labelPlacement="outside"
          startContent={
            <div className="pointer-events-none flex items-center">
              <span className="text-default-400 text-small">@</span>
            </div>
          }
          
        />
        
      </div>

      <div className="flex w-full flex-wrap md:flex-nowrap mb-6 md:mb-0 gap-4">
       
      <Input
          type="text"
          label="Plan Name"
          placeholder="Premium"
          labelPlacement="outside"
          
          isRequired
          
        />

        <Input
          type="number"
          label="Price"
          placeholder="0.00"
          labelPlacement="outside"
          description="Minimum Price per Month, or 0 for Freemium"
          isRequired
          startContent={
            <div className="pointer-events-none flex items-center">
              <span className="text-default-400 text-small">$</span>
            </div>
          }
        />
        <Input
          type="url"
          label="Website"
          placeholder="700.tools"
          isRequired
          labelPlacement="outside"
          startContent={
            <div className="pointer-events-none flex items-center">
              <span className="text-default-400 text-small">https://</span>
            </div>
          }
        />
      </div>
      
    </div>  
  );
}
