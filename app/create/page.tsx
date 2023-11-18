"use client"

import React from "react";
import {Button, Input} from "@nextui-org/react";
import { useState } from "react";

import {Popover, PopoverTrigger, PopoverContent, Skeleton} from "@nextui-org/react";

import { AddIcon, QuestionIcon } from "@chakra-ui/icons";
import { Pointer } from "lucide-react";
import { create } from "@/lib/register";

interface Plan {
  name: string;
  price: string;
}
interface PlanCardProps {
  plan: Plan;
  onRemove: () => void;
}

const PlanCard: React.FC<PlanCardProps> = ({ plan, onRemove }) => {
  return (
    <div className="card">
      <p>Plan Name: {plan.name}</p>
      <p>Price: {plan.price}</p>
      <Button onClick={onRemove}>Remove</Button>
    </div>
  );
};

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

  const [plans, setPlans] = useState<Plan[]>([{ name: '', price: '' }]);
  const maxPlans = 4;
  const minPlans = 1;

  const handleAddPlan = () => {
    if (plans.length < maxPlans) {
      setPlans([...plans, { name: '', price: '' }]);
    }
  };

  const handleRemovePlan = (index: number) => {
    if (plans.length > minPlans) {
      const updatedPlans = [...plans];
      updatedPlans.splice(index, 1);
      setPlans(updatedPlans);
    }
  };

  const handlePlanChange = (index: number, field: keyof Plan, value: string) => {
    const updatedPlans = [...plans];
    updatedPlans[index][field] = value;
    setPlans(updatedPlans);
  };

  const handleSubmit = () => {
    // Assuming you want to display the data in JSON format in the alert
    const formData = {
      plans: plans.map((plan) => ({ ...plan })),
      // Add other form data here
    };

    const json = (JSON.stringify(formData, null, 2));
    create(json);
  };

  const setCreate = () => {
    
  };


  return (
    <div className="flex flex-col gap-4">
  <div className="flex flex-wrap w-full gap-4 mb-6 md:mb-0 md:flex-nowrap" style={{ justifyContent: 'center', alignItems: 'center', marginTop: '10px', marginBottom: '10px'}}>
    <div  >
      Logo:
      
    
      <div
        className={`image-drop-zone ${dragging ? 'dragging' : ''}`}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        style={{ width: '200px', height: '180px', border: '2px dashed #ccc',marginTop:'5px', position: 'relative' }}
      >
        {imageSrc && <>
      <div
        style={{
          position: 'absolute',
          top: '0px',
          right: '0px',
          cursor: 'pointer',
          background: 'black',
          padding: '5px',
          borderRadius: '0px 0px 0px 20px',
          boxShadow: '0 0 3px rgba(0, 0, 0, 0.3)',
        }}
        onClick={() => setImageSrc(null)}
      >
        X
      </div>
    </>}
    <div className="App" onClick={() => document.getElementById('file-input')?.click()}>
{!imageSrc && <>
        <p style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%, -50%)' }}>Drag & Drop Image Here</p>
        
        <label style={{ position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)' }}>
          <p>Or click to select a file</p>
        </label>
        </>
}
        {imageSrc && <><img src={imageSrc} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius:'10px' }} alt="Dropped Image" />
       
       
      </>
        }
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
    </div>

   

    <div className="flex flex-wrap w-full gap-4 mb-6 md:mb-0 ">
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
    <Input
  type="text"
  label="twitter"
  endContent={
    <span style={{cursor: 'pointer', zIndex:'99'}}> 
      
      <Popover 
      showArrow
      backdrop="opaque"
      placement="right"
      
      classNames={{
        base: [  
          // arrow color
          "before:bg-default-200"
        ],
        content: [
          "py-3 px-4 border border-default-200",
          "bg-gradient-to-br from-white to-default-300",
          "dark:from-default-100 dark:to-default-50",
        ],
      }}
    >
      
      <PopoverTrigger>
      <QuestionIcon boxSize={14} />
      </PopoverTrigger>
      <PopoverContent>
        {(titleProps) => (
         
         <div className="max-w-[600px] w-full flex items-center gap-3">
         <div>
           <Skeleton className="flex w-12 h-12 rounded-full"/>
         </div>  
         <div className="flex flex-col w-full gap-2">
           <Skeleton className="w-3/5 h-3 rounded-lg"/>
           <Skeleton className="w-4/5 h-3 rounded-lg"/>
         </div>
       </div>
          
        )}
      </PopoverContent>
    </Popover>
    </span>
  }
  startContent={
    <div className="flex items-center pointer-events-none">
      <span className="text-default-400 text-small">@</span>
    </div>
  }
  placeholder="700tools"
/>
         
    </div>
  </div>

  <div className="max-w-[300px] w-full flex items-center gap-3">
      <div>
        <Skeleton className="flex w-12 h-12 rounded-full"/>
      </div>  
      <div className="flex flex-col w-full gap-2">
        <Skeleton className="w-3/5 h-3 rounded-lg"/>
        <Skeleton className="w-4/5 h-3 rounded-lg"/>
      </div>
    </div>
    
  <div>
      {/* Existing code for image drop zone and other inputs */}

      <Button className="mb-1" style={{ width: 'auto' }} onClick={handleAddPlan}>
          + ADD PLAN
        </Button>
      {/* Section for adding plans */}
      {plans.map((plan, index) => (
        <div key={index} className="flex flex-wrap gap-2 mb-6 md:mb-0 md:flex-nowrap">
          <Input
            type="text"
            label={`Plan ${index + 1}`}
            placeholder="Premium"
            value={plan.name}
            onChange={(e) => handlePlanChange(index, 'name', e.target.value)}
            isRequired
          />

          <Input
            type="number"
            label={`Price`}
            placeholder="0.00"
            value={plan.price}
            onChange={(e) => handlePlanChange(index, 'price', e.target.value)}
            description="Minimum Price per Month, or 0 for Freemium"
            isRequired
            startContent={
              <div className="flex items-center pointer-events-none">
                <span className="text-default-400 text-small">$</span>
              </div>
            }
          />

{plans.length > minPlans && (
            <Button onClick={() => handleRemovePlan(index)}>Remove</Button>
          )}
        </div>
      ))}
  {/* Button to add a new plan */}
 
  <Button style={{ width: 'auto' }} onClick={handleSubmit}>
          Submit
        </Button>
      
     
    </div>

  <Button onClick={handleSubmit}>Create</Button>
</div>


  );
}
