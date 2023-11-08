"use client"

import React from "react";
import {Button, Input} from "@nextui-org/react";
import { useState } from "react";


export default function App() {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imageURL, setImageURL] = useState<string | undefined>(undefined);

  const [dragging, setDragging] = useState(false);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  
    const fileInput = e.target;
    if (fileInput.files && fileInput.files.length > 0) {
      const image = fileInput.files[0];
      const imageUrl = URL.createObjectURL(image);
      setImageSrc(imageUrl);
    }
  };

 

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const image = files[0];
      const imageUrl = URL.createObjectURL(image);
      setImageSrc(imageUrl);
    }
  };

 
  return (
    <div className="flex flex-col gap-4" > 
        <div className="flex flex-wrap w-full gap-4 mb-6 mm md:mb-0 md:flex-nowrap" style={{ justifyContent: 'center', alignItems: 'center', marginTop: '10px', marginBottom: '10px'}}>
       
        
        <div className="App"  onClick={() => document.getElementById('file-input')?.click()}>
          
        <div
      className={`image-drop-zone ${dragging ? 'dragging' : ''}`}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <p>Drag & Drop Image Here</p>
      {imageSrc && <img src={imageSrc} height={80} width={160} alt="Dropped Image" />}
      <label htmlFor="file-input">
        <p>Or click to select a file</p>
      </label>
      <input
        type="file"
        id="file-input"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
        hidden
      />
    </div>

    </div>

       
      {imageURL ? (
        <img
        
        onClick={() => document.getElementById('file-input')?.click()}
          src={imageURL}
          alt="Selected Image"
          style={{ maxWidth: '160px', borderRadius: '15px' }}
        />
      ) : (
        <img
        
        onClick={() => document.getElementById('file-input')?.click()}
          src="https://cdn.700.tools/addIcon.png" // Replace with the path to your default image
          alt="Default Image"
          style={{ maxWidth: '160px', minWidth: '160px', borderRadius: '15px' }}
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
      <Button >Create</Button>
    </div>  
  );
}
