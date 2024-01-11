"use client"

import type { Metadata } from 'next'


import axios from "axios";
import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import styled from "styled-components";

import { useSearchParams, redirect } from 'next/navigation'

import { PlusCircle, XCircle } from "lucide-react";

import {Tabs, Tab, Textarea} from "@nextui-org/react"; 

import RichTextEditor from '@/src/components/RichTextEditor';


import './styles.css'

import { format, addMonths } from 'date-fns';

import {Button, Input} from "@nextui-org/react";
import { SingleImageDropzone } from "@/src/components/single-image-dropzone";
import { useEdgeStore } from "@/src/lib/edgestore";

import {Popover, PopoverTrigger, PopoverContent, Skeleton} from "@nextui-org/react";

import { AddIcon, QuestionIcon } from "@chakra-ui/icons";
import { useRouter } from 'next/navigation'

import {CircularProgress} from "@nextui-org/react";

interface Plan {
  name: string | null;
  price: string | null;
}


export const metadata: Metadata = {
  title: 'Boringlaunch', 
  description: 'Boringlaunch X 700.tools Collab',
  openGraph: {
    images: 'https://cdn.700.tools/feature.jpg',
  },

};

const Submit = () => {

  
  const searchParams = useSearchParams()

  
  const [file, setFile] = useState<File>();
  const [progress, setProgress] = useState(0);
 
  const { edgestore } = useEdgeStore();

  const [Owner, setOwner] = useState(searchParams?.get('email') || '');
  const [toolName, setToolName] = useState(searchParams?.get('toolName') || '');
  const [toolUrl, setToolUrl] = useState("");
  const [slogan, setSlogan] = useState(searchParams?.get('slogan') || '');
  const [description, setDescription] = useState<string>("");
  const [website, setWebsite] = useState(searchParams?.get('website')?.replace(/https?:\/\//g, '') || '');
  const [twitter, setTwitter] = useState(searchParams?.get('twitter')?.replace("@", '') || '');
 
 
  const [imageURL, setimageURL] = useState(searchParams?.get('imageUrl') || '');
 
  
  const [isLOAD, setisLoad] = useState(false);

 

  

 
  const [plans, setPlans] = useState("");
  const maxPlans = 4;
  const minPlans = 1;
 
  const [allplans, setAllPlans] = useState<Plan[]>([{ name: '', price: '' }]);

  const handleRemovePlan = (index: number): void => {
    setAllPlans((prevPlans) => {
      const updatedPlans = [...prevPlans];
      updatedPlans.splice(index, 1);
  
      // Check if all plans are empty, and set plans to an empty string if true
      const allPlansEmpty = updatedPlans.every(plan => plan.name === '' && plan.price === '');
      const plansString = allPlansEmpty ? '' : JSON.stringify(updatedPlans, null, 2);
  
      setPlans(plansString);
      return updatedPlans;
    });
  };

const handlePlanChange = (index: number, field: keyof Plan, value: string): void => {
  if (allplans) {
    const updatedPlans = [...allplans];
    updatedPlans[index][field] = value;

    // Check if all input values are empty, and set plans to an empty string if true
    const allInputsEmpty = updatedPlans.every(plan => plan.name === '' && plan.price === '');
    const plansString = allInputsEmpty ? '' : JSON.stringify(updatedPlans, null, 2);

    setAllPlans(updatedPlans);
    setPlans(plansString);
  }
};



  const handleAddPlan = (): void => {
    // Check if all inputs are empty
    const allInputsEmpty = allplans?.every((plan) => plan.name === '' && plan.price === '');

    if (allplans && allplans.length < maxPlans ) {
      setAllPlans([...allplans, { name: '', price: '' }]);
    } else {
      
      
    }
  };
  
  
  const handleEditorChange = (value:any) => {
    setDescription(value);
  };

  const handleChange = (name: string) => (e: any) => {
    
    const { value } = e.target;

    switch (name) {
      case "Owner":
        setOwner(e.target.value);
        
        break;

        case "toolName":
          setToolName(e.target.value.replace(/^( )+/, ''));
          const urlTool = e.target.value.replace(/^( )+/, '').replace(/\s+/g, '-');
      setToolUrl(urlTool);
          break;
      case "slogan":
        setSlogan(e.target.value);
        break;
        case "website":
      // Remove "http://" and "https://" from the input value
      const webst = value.replace(/https?:\/\//g, '');

      setWebsite(webst);
      break;
      case "description":
        setDescription(e.target.value);
        break;
        case "twitter":
      
        // Remove "http://" or "https://"
  const step1 = value.replace(/^(https?:\/\/)/, '');
  
  // Remove "www."
  const step2 = step1.replace(/www\./, '');
  
  // Remove domain patterns like "twitter.com/" or "x.com/"
  const step3 = step2.replace(/(twitter\.com|x\.com)\//g, '');
  
  // Remove "@" symbol
  const twtr = step3.replace(/@/g, '');
        
        setTwitter(twtr);
        break;
        
      default:
        break;
    }
  };


const currentDate = new Date();

  // Add 6 months to the current date
  const paidTo = addMonths(currentDate, 6);


const handleUpload = async (file: any) => {
  if (file) {

    const res = await edgestore.myPublicImages.upload({
      file,
      input: { type: "post" },
      onProgressChange: (progress) => {
        setProgress(progress);
      },
    });

let currentProgress = 0;
    const interval = setInterval(() => {
      
      if (currentProgress === 100) {
        clearInterval(interval);
      }
    }, 100);

    setimageURL(res.url);
    
  }
}
  const handleSubmit = async (e: any) => {
    setisLoad(true);
     e.preventDefault();
   
 
     const Tool = {
      
       toolName,
       toolUrl,
       slogan,
       imageURL,
       description,
       website,
       twitter,
       plans,
       Owner: Owner || null,
      
       
     };
 
     try {
       const res = await axios.post("/api/shivam", Tool);
 
       if (res.data.error) {
         
        toast.error(res.data.error);
         setisLoad(false);
       }
 
       if (!res.data.error) {
        toast.success("Tool created successfully.");
        
         setisLoad(false);
         
        
         
         
       }
       
     } catch (error) {
      toast.error("Uh, Error Please Try Again.");
      setisLoad(false);
       
       console.log(error);
     }
   };


 

  return (
    
    <form onSubmit={handleSubmit} >
    <div className="flex flex-col gap-4">
  <div className="flex flex-wrap w-full gap-4 mb-6 md:mb-0 md:flex-nowrap" style={{ justifyContent: 'center', alignItems: 'center', marginTop: '10px', marginBottom: '10px'}}>
   
   
    <div  >
      
      
    
      <div className="flex flex-col items-center gap-2">
      Logo: 
     
      <div className="container">
      <SingleImageDropzone
        width={200}
        height={200}
        value={file ? file : imageURL}
        
        dropzoneOptions={{
          maxSize: 1024 * 1024 * 2, // 1MB
        }}
        onChange={(file) => {
          setFile(file);
          handleUpload(file);
        }}
      />
      {file && progress < 100 && (
        <div className="overlay">
          
          <CircularProgress label="Loading..." />
         
        </div>
      )}
    </div>
    
    
    </div>
    </div>

   

    <div className="flex flex-wrap w-full gap-4 mb-6 md:mb-0 ">
     
    <Input
        type="text"
        id="Owner"
        label="Email Owner"
        value={Owner}
        disabled={isLOAD}
        placeholder="..@..."
        
        name="Owner"
            onChange={handleChange("Owner")}
           
      />

    <Input
        type="text"
        id="toolName"
        label="Tool Name"
        value={toolName}
        isRequired
        disabled={isLOAD}
        placeholder="700 Tools"
         endContent={
    <span style={{cursor: 'pointer'}}> 
      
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
       {"The official name or title of the tool."}
      </PopoverContent>
    </Popover>
    </span>
  }
        name="toolName"
            onChange={handleChange("toolName")}
           
      />
     
      <Input
        type="text"
        label="Slogan"
        value={slogan}
         endContent={
    <span style={{cursor: 'pointer'}}> 
      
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
       {"A catchy tagline summarizing the tool's unique value."}
      </PopoverContent>
    </Popover>
    </span>
  }
        disabled={isLOAD}
        placeholder="700 Tools: Founder tool showcase."
        name="slogan"
            onChange={handleChange("slogan")}
      />
     
      <Input
      type="text"
      label="Website"
      value={website}
      placeholder="700.tools"
      isRequired
      disabled={isLOAD}
      name="website"
            onChange={handleChange("website")}

             endContent={
    <span style={{cursor: 'pointer'}}> 
      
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
       {"URL for users to get more information or sign up for the tool."}
      </PopoverContent>
    </Popover>
    </span>
  }
      startContent={
        <div className="flex items-center pointer-events-none">
          <span className="text-default-400 text-small">https://</span>
        </div>
      }
    />
  
    <Input
  type="text"
  label="twitter"
  id="twitter"
  value={twitter}
  disabled={isLOAD}
  name="twitter"
  onChange={handleChange("twitter")}
  endContent={
    <span style={{cursor: 'pointer'}}> 
      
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
       {"Twitter username for tool/founder for updates and engagement."}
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

 
    
  <div>
        
      <Button radius="full" size="sm" onClick={handleAddPlan}><PlusCircle /> Add Plan</Button>
      {allplans.map((plan, index) => (
        <div key={index} className="flex flex-wrap gap-2 mb-6 md:mb-0 md:flex-nowrap">
         <Input
      type="text"
      label="Plan Name"
      placeholder="Premium"

      
      disabled={isLOAD}
            onChange={(e) => handlePlanChange(index, 'name', e.target.value)}
            
          />

<div style={{width:'85%'}}>
<Input
      type="number"
      label="Plan Price"
      placeholder="0.00"
      
               endContent={
            <div className="flex items-center pointer-events-none">
              <span className="text-default-400 text-small">$</span>
            </div>
          }
          
      disabled={isLOAD}
            onChange={(e) => handlePlanChange(index, 'price', e.target.value)}
            
          />
</div>
          
            <span onClick={() => handleRemovePlan(index)}><XCircle /></span>
          
        </div>
      ))}

    
      </div>
    
      <div className="flex flex-col w-full">
  
      <Tabs 
        aria-label="Options"         
        
        
      >
        <Tab key="text" title="Text" >

        <RichTextEditor value={description} onChange={handleEditorChange} />
        
        </Tab>
        <Tab key="html" title="HTML" >
        <Textarea
      value={description}
      onValueChange={handleEditorChange}
      height={500}
      
      width={"100%"}
      placeholder="Enter your HTML description"
      
      
    />
        </Tab>
        
      </Tabs>
      
    </div>  



  <Button  type="submit" isLoading={isLOAD}
          value="Add Tool">Create</Button>
</div>
</form>



  );
}

export default Submit;