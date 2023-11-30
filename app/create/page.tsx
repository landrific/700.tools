"use client"

import { useGlobalState } from "@/app/context/globalProvider";
import axios from "axios";
import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import styled from "styled-components";
import Link from "next/link";

import 'froala-editor/css/froala_style.min.css';

import 'froala-editor/css/froala_editor.pkgd.min.css';

import FroalaEditorComponent from 'react-froala-wysiwyg';

import RichTextEditor from '@/components/RichTextEditor';

import { add, plus } from "@/app/utils/Icons";

import {Checkbox} from "@nextui-org/react";
import {Switch} from "@nextui-org/react";


import {Button, Input} from "@nextui-org/react";
import { SingleImageDropzone } from "@/components/single-image-dropzone";
import { useEdgeStore } from "@/lib/edgestore";

import {Popover, PopoverTrigger, PopoverContent, Skeleton} from "@nextui-org/react";

import { AddIcon, QuestionIcon } from "@chakra-ui/icons";
import { useRouter } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from "@/app/api/auth/[...nextauth]/route";


import dynamic from 'next/dynamic';

const QuillNoSSRWrapper = dynamic(import('react-quill'), {
  ssr: false,
  loading: () => <p>Loading ...</p>,
})

const modules = {
  toolbar: [
    [{ header: '1' }, { header: '2' }, { header: '3' }, { font: [] }],
    [{ size: [] }],
    ['bold', 'italic', 'underline', 'strike', 'blockquote'],
    [
      { list: 'ordered' },
      { list: 'bullet' },
      { indent: '-1' },
      { indent: '+1' },
    ],
    ['link', 'image', 'video'],
    ['clean'],
  ],
  clipboard: {
    // toggle to add extra line breaks when pasting HTML:
    matchVisual: false,
  },
}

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


  const [file, setFile] = useState<File>();
  const [progress, setProgress] = useState(0);
 
  const { edgestore } = useEdgeStore();

  const [dragging, setDragging] = useState(false);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  

  const [toolName, setToolName] = useState("");
  const [slogan, setSlogan] = useState("");
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState("");
  const [twitter, setTwitter] = useState("");
  const [Owner, setOwner] = useState("");
  const [plan, setPlan] = useState("");
  const [price, setPrice] = useState("");
  const [imageURL, setimageURL] = useState("");
  const [plans, setplans] = useState({});
  
  const [isLOAD, setisLoad] = useState(false);

  async function handleImageupload() {
    if (file) {
      const res = await edgestore.myPublicImages.upload({
        file,
        input: { type: "post" },
        onProgressChange: (progress) => {
          setProgress(progress);
        },
      });
      // save your data here
      setimageURL(res.url);
      toast.success("Task created successfully.");
         
         setisLoad(false);
         //router.push('/mytools');
    }
  }

  const handleMerge = () => {
    // Merge values into a JSON object
    const mergedObject = {
      plan,
      price,
    };

    const deals = JSON.stringify(mergedObject, null, 2);
    // Set the merged data in state
    setplans(deals);
  };
  useEffect(() => {
    // Run handleMerge every second
    const intervalId = setInterval(handleMerge, 100);

    // Clear the interval on component unmount
    return () => clearInterval(intervalId);
  }, [plan, price]);

 
  const [allplans, setAllPlans] = useState<Plan[]>([{ name: '', price: '' }]);
  const maxPlans = 4;
  const minPlans = 1;

 

  const handleRemovePlan = (index: number) => {
    if (allplans.length > minPlans) {
      const updatedPlans = [...allplans];
      updatedPlans.splice(index, 1);
      setAllPlans(updatedPlans);
    }
  };

  const handlePlanChange = (index: number, field: keyof Plan, value: string) => {
    const updatedPlans = [...allplans];
    updatedPlans[index][field] = value;
    setAllPlans(updatedPlans);
  };

  const [planName, setPlanName] = useState('');
  const [planPrice, setPlanPrice] = useState('');
  

  const handleAddPlan = () => {
    if (planName && planPrice) {
      setAllPlans([...allplans, { name: planName, price: planPrice }]);
      setPlanName(''); // Clear the input after adding the plan
      setPlanPrice('');
    }
  };

  const handleEditorChange = (value:any) => {
    setDescription(value);
  };

  const handleChange = (name: string) => (e: any) => {
    switch (name) {
      case "toolName":
        setToolName(e.target.value);
        break;
      case "slogan":
        setSlogan(e.target.value);
        break;
        case "website":
        setWebsite(e.target.value);
        break;
      case "description":
        setDescription(e.target.value);
        break;
        case "twitter":
        setTwitter(e.target.value);
        break;
        case "plan":
        setPlan(e.target.value);
        break;
        case "price":
          setPrice(e.target.value);
          break;
      default:
        break;
    }
  };
const deals = JSON.stringify(plans, null, 2);

const router = useRouter()

  const handleSubmit = async (e: any) => {
    setisLoad(true);
     e.preventDefault();
   
     
     if (file) {
      const res = await edgestore.myPublicImages.upload({
        file,
        input: { type: "post" },
        onProgressChange: (progress) => {
          setProgress(progress);
        },
      });


      setimageURL(res.url);
      
    }

    
 
     const task = {
       toolName,
       slogan,
       imageURL,
       description,
       website,
       Owner,
       twitter,
       plans,
       
     };
 
     try {
       const res = await axios.post("/api/tasks", task);
 
       if (res.data.error) {
         
        toast.error(res.data.error);
         setisLoad(false);
       }
 
       if (!res.data.error) {
        toast.success("Task created successfully.");
         
         setisLoad(false);
         //router.push('/mytools');
        
         
         
       }
       
     } catch (error) {
      toast.error("Uh oh! Something went wrong.");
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
      <SingleImageDropzone
        width={200}
        height={200}
        value={file}
        
        dropzoneOptions={{
          maxSize: 1024 * 1024 * 2, // 1MB
        }}
        onChange={(file) => {
          setFile(file);
        }}
      />
      
    </div>
    </div>

   

    <div className="flex flex-wrap w-full gap-4 mb-6 md:mb-0 ">
      <Input
        type="text"
        id="toolName"
        label="Tool Name"
        isRequired
        disabled={isLOAD}
        placeholder="700 Tools"
        name="toolName"
            onChange={handleChange("toolName")}
           
      />
      <Input
        type="text"
        label="Slogan"
        disabled={isLOAD}
        placeholder="700 Tools: Founder tool showcase."
        name="slogan"
            onChange={handleChange("slogan")}
      />
     
      <Input
      type="text"
      label="Website"
      placeholder="700.tools"
      isRequired
      disabled={isLOAD}
      name="website"
            onChange={handleChange("website")}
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
       twss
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
      {/* Existing code for image drop zone and other inputs */}

      <Button onClick={handleAddPlan}>+ ADD PLAN</Button>
      
      {/* Section for adding plans */}
      {allplans.map((plan, index) => (
        <div key={index} className="flex flex-wrap gap-2 mb-6 md:mb-0 md:flex-nowrap">
          <Input
        type="text"
        label="Plan Name"
        placeholder="Premium"
        
        disabled={isLOAD}
        onChange={(e) => setPlan(e.target.value)}
        
        isRequired
      />

<Input
        type="number"
        label="Plan Price"
        placeholder="0.00"
        disabled={isLOAD}
        
        onChange={(e) => setPrice(e.target.value)}
        isRequired
      />


      
{allplans.length > minPlans && (
            <Button onClick={() => handleRemovePlan(index)}>Remove</Button>
          )}
        </div>
      ))}
 

 
     
    </div>

    <RichTextEditor value={description} onChange={handleEditorChange} />
      <div>
        <h2>Preview:</h2>
        <div dangerouslySetInnerHTML={{ __html: description }} />
        {description}
      </div>

   



  <Button  type="submit" isLoading={isLOAD}
          value="Add Tool">Create</Button>
</div>
</form>


  );
}


const CreateContentStyled = styled.form`
  > h1 {
    font-size: clamp(1.2rem, 5vw, 1.6rem);
    font-weight: 600;
  }

  color: ${(props) => props.theme.colorGrey1};

  .input-control {
    position: relative;
    margin: 1.6rem 0;
    font-weight: 500;

    @media screen and (max-width: 450px) {
      margin: 1rem 0;
    }

    label {
      margin-bottom: 0.5rem;
      display: inline-block;
      font-size: clamp(0.9rem, 5vw, 1.2rem);

      span {
        color: ${(props) => props.theme.colorGrey3};
      }
    }

    input,
    textarea {
      width: 100%;
      padding: 1rem;

      resize: none;
      background-color: ${(props) => props.theme.colorGreyDark};
      color: ${(props) => props.theme.colorGrey2};
      border-radius: 0.5rem;
    }
  }

  .submit-btn button {
    transition: all 0.35s ease-in-out;

    @media screen and (max-width: 500px) {
      font-size: 0.9rem !rejected;
      padding: 0.6rem 1rem !rejected;

      i {
        font-size: 1.2rem !rejected;
        margin-right: 0.5rem !rejected;
      }
    }

    i {
      color: ${(props) => props.theme.colorGrey0};
    }

    &:hover {
      background: ${(props) => props.theme.colorPrimaryGreen} !rejected;
      color: ${(props) => props.theme.colorWhite} !rejected;
    }
  }

  .toggler {
    display: flex;
    align-items: center;
    justify-content: space-between;

    cursor: pointer;

    label {
      flex: 1;
    }

    input {
      width: initial;
    }
  }
`;



const TaskStyled = styled.main`
  position: relative;
  padding: 2rem;
  width: 100%;
  background-color: ${(props) => props.theme.colorBg2};
  border: 2px solid ${(props) => props.theme.borderColor2};
  border-radius: 1rem;
  height: 100%;

  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 0.5rem;
  }

  .btn-rounded {
    position: fixed;
    top: 4.9rem;
    right: 5.1rem;
    width: 3rem;
    height: 3rem;
    border-radius: 50%;

    background-color: ${(props) => props.theme.colorBg};
    border: 2px solid ${(props) => props.theme.borderColor2};
    box-shadow: 0 3px 15px rgba(0, 0, 0, 0.3);
    color: ${(props) => props.theme.colorGrey2};
    font-size: 1.4rem;

    display: flex;
    align-items: center;
    justify-content: center;

    @media screen and (max-width: 768px) {
      top: 3rem;
      right: 3.5rem;
    }
  }

  .tasks {
    margin: 2rem 0;
  }

  > h1 {
    font-size: clamp(1.5rem, 2vw, 2rem);
    font-weight: 800;
    position: relative;

    &::after {
      content: "";
      position: absolute;
      bottom: -0.5rem;
      left: 0;
      width: 3rem;
      height: 0.2rem;
      background-color: ${(props) => props.theme.colorPrimaryGreen};
      border-radius: 0.5rem;
    }
  }

  .create-task {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;

    height: 16rem;
    color: ${(props) => props.theme.colorGrey2};
    font-weight: 600;
    cursor: pointer;
    border-radius: 1rem;
    border: 3px dashed ${(props) => props.theme.colorGrey5};
    transition: all 0.3s ease;

    i {
      font-size: 1.5rem;
      margin-right: 0.2rem;
    }

    &:hover {
      background-color: ${(props) => props.theme.colorGrey5};
      color: ${(props) => props.theme.colorGrey0};
    }
  }
`;