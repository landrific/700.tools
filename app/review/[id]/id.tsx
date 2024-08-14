"use client";

import Link from 'next/link';
import { Button, Chip } from '@nextui-org/react';
import { ArrowRightCircle, CheckCircle, ChevronLeftCircle, ChevronRightCircle, ClipboardCopy, ExternalLink, FileEdit, Pen, Trash2, XCircle } from 'lucide-react';
import Error from './404';
import { useState } from 'react';
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
 
import Image from 'next/image';
import { Card, Metric, Text } from "@tremor/react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


interface Props {
  user: any;
   tool: any;
   founder: any;
   admins: any;
 }

 interface Plan {
  name: string | null;
  price: string | null;
}

function ReviewID({ tool, user, founder, admins }: Props) {
const router = useRouter();
 
const [allplans, setAllPlans] = useState<Plan[]>(tool.plans && JSON.parse(tool.plans) || [{ name: '', price: '' }]);



 const [copied, setCopied] = useState(false);

 const toolUrl = tool.toolUrl;

  let status = '';

    if (tool?.isAccepted) {
      status = 'Accepted';
    } else if (tool?.isRejected) {
      status = 'Rejected';
    } else {
      status = 'In Review';
    }
  
    const handleButtonClick = async () => {
      
      const text = tool?.Owner || '';

      await navigator.clipboard.writeText(text);

      setCopied(true);


    };

    const handleAccept = async () => {
      
       const Tool = {
         
         toolUrl,
         isAccepted: true,
         isRejected: false,
        
         
       };
   
       try {
         const res = await axios.post(`/api/admin`, Tool);
   
         if (res.data.error) {
           
          toast.error(res.data.error);
          
         }
   
         if (!res.data.error) {
          toast.success("Tool Accepted.");
          
         }
         
       } catch (error) {
        toast.error("Uh, Error Please Try Again.");
       
         
         console.log(error);
       }
       router.refresh();
     };

     const handleReject = async () => {
      
      const Tool = {
        
        toolUrl,
        
        isAccepted: false,
         isRejected: true,
        
      };
  
      try {
        const res = await axios.post(`/api/admin`, Tool);
  
        if (res.data.error) {
          
         toast.error(res.data.error);
         
        }
  
        if (!res.data.error) {
         toast.error("Tool Rejected.");
         
        }
        
      } catch (error) {
       toast.error("Uh, Error Please Try Again.");
      
        
        console.log(error);
      }
      router.refresh();
    };

    const handleDelete = async () => {
      try {
        const res = await axios.delete(`/api/admin/${tool.toolUrl}`);
        toast.success("Tool deleted");
  
        router.push("/mytools")
      } catch (error) {
        console.log(error);
        toast.error("Something went wrong");
      }
      router.refresh();
    };

    const handlePromoted = async () => {
      
      const Tool = {
        
        toolUrl,
        isPromoted: !tool.isPromoted,
        
      };
  
      try {
        const res = await axios.post(`/api/admin`, Tool);
  
        if (res.data.error) {
          
         toast.error(res.data.error);
         
        }
  
        if (!res.data.error) {
         toast.success("Tool Promoted.");
         
        }
        
      } catch (error) {
       toast.error("Uh, Error Please Try Again.");
      
        
        console.log(error);
      }
      router.refresh();
    };

    const handleVerified = async () => {
      
      const Tool = {
        
        toolUrl,
        isVerified: !tool.isVerified,
        
      };
  
      try {
        const res = await axios.post(`/api/admin`, Tool);
  
        if (res.data.error) {
          
         toast.error(res.data.error);
         
        }
  
        if (!res.data.error && Tool.isVerified) {
         toast.success("Tool Verified.");
         
        } else if (!res.data.error && !Tool.isVerified) {
          toast.success("Tool UnVerified.");
          
         }
        
      } catch (error) {
       toast.error("Uh, Error Please Try Again.");
      
        
        console.log(error);
      }
      router.refresh();
    };


    const handle1Month = async () => {
      
      const currentDate = new Date();

  // Add 30 days to the current date
  const futureDate = new Date(currentDate);
  futureDate.setDate(futureDate.getDate() + 30);

  
  const paidTo = futureDate.toISOString();

      const Tool = {
        
        toolUrl,
        
        paidTo,
        
      };
  
      try {
        const res = await axios.post(`/api/admin`, Tool);
  
        if (res.data.error) {
          
         toast.error(res.data.error);
         
        }
  
        if (!res.data.error) {
         toast.success("1 Month Added.");
         
        }
        
      } catch (error) {
       toast.error("Uh, Error Please Try Again.");
      
        
        console.log(error);
      }
      router.refresh();
    };

    const handle3Months = async () => {
      
      const currentDate = new Date();

  // Add 30 days to the current date
  const futureDate = new Date(currentDate);
  futureDate.setDate(futureDate.getDate() + 90);

  
  const paidTo = futureDate.toISOString();

      const Tool = {
        
        toolUrl,
        
        paidTo,
        
      };
  
      try {
        const res = await axios.post(`/api/admin`, Tool);
  
        if (res.data.error) {
          
         toast.error(res.data.error);
         
        }
  
        if (!res.data.error) {
         toast.success("3 Months Added.");
         
        }
        
      } catch (error) {
       toast.error("Uh, Error Please Try Again.");
      
        
        console.log(error);
      }
      router.refresh();
    };

  return (
    <>
    

    {admins?.role === "ADMIN" && tool ? (
 <div className='w-full'>



 {/* Left side */}
 <div style={{ alignItems: 'center' }}>
   <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
    
     {/* Circular Image */}
     <img
       src={tool.logos || tool.imageURL} // Replace with the actual path to your image
       alt={tool.toolName}
       width={80} height={80}
       
       style={{ width: '80px', height: '80px', borderRadius: '10%' }}
     />

    {/* Title, Status, and Twitter */}
    <div style={{ marginLeft: '12px' }}>
              
              
       {/* Title */}

      

       ToolName: <h1  style={{ fontSize:'18px', display: 'inline-block' }}>
       <strong>{tool?.toolName} </strong>
      {tool.isVerified ? <img src={"/verified.png"} style={{minHeight: "5px", margin:'1px', display:'inline'}} alt='' width={20} height={20} />
     : "" } </h1>
       {/* Status */}

                <span style={{
                  backgroundColor: getStatusColor(status),
                  fontWeight: "18px",
                  color:'black',
                  padding: '2px 15px 2px 15px',
                  borderRadius: '50px',
                }}>
                  {status}
                </span>
          

       
       <div>
Twitter: 
       {tool?.twitter ? (
       <Link href={"https://x.com/"+tool?.twitter} target='_blank'>
         <span >
         
<div style={{ display: 'flex', alignItems: 'center' }}>
 <svg className="fill-current" height="12" viewBox="0 0 1200 1227" width="14" xmlns="http://www.w3.org/2000/svg">
   <path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z"></path>
 </svg>
 <span style={{ marginLeft: '4px' }}>@{tool.twitter}</span>
</div>


         </span>
         </Link>
         ) : null}
       </div>


       {/* Slogan in gray */}
      Slogan: {tool?.slogan && <p style={{ color: 'gray' }}>{tool.slogan}</p> }
     </div>
   </div>

   <div style={{ marginLeft: 'auto'}}>
   <div style={{ display: 'flex', alignItems: 'center' }}>
      Owner: {founder?.name} <br />
      Email: {tool?.Owner} {" "} <ClipboardCopy style={{cursor:'pointer'}} onClick={handleButtonClick} /> {" "} {copied ? "Copied!" : ''}
    </div>
    Views: {tool.views} | Clicks: {tool.Clicks} <br />
    Category: {tool.category ? tool.category : "None"} <br />
    Promoted: {tool.isPromoted ? "Yes" : "No"} <br /> {admins.role === "ADMIN" && <Button onClick={handlePromoted}> {tool.isPromoted ? "Disable" : "Enable"} </Button> }  <br />
    <hr />
    Verified: {tool.isVerified ? "Yes" : "No"} <br /> {admins.role === "ADMIN" && <Button onClick={handleVerified}> {tool.isVerified ? "Disable" : "Enable"} </Button> }  <br /><hr />
    Added on: {tool.createdAt.toLocaleString()} | Expire on: {tool.paidTo.toLocaleString()} <br /><br />
    <Button
          
          onClick={handle1Month}   >
          Add 1 Month
        </Button> 

        <Button
          
          onClick={handle3Months}   >
          Add 3 Months
        </Button>

        <hr />
    <Button
          className="reject"
          onClick={handleReject}   >
          <XCircle color="#ff0606" /> Reject
        </Button>

        <Button
          className="accept"
          onClick={handleAccept}   >
         
          <CheckCircle color="#67b551" /> Accept
        </Button>

<Link href={"/edit/" + tool.toolUrl}>
        <Button
          className="edit"
           >
         
         <FileEdit /> Edit
        </Button>
        </Link>
      

      <AlertDialog>
      <AlertDialogTrigger asChild>
      {user.email === "digi.vcc@gmail.com" || user.email === "soufianeelbasraoui@gmail.com" && (
  <Button
  className="delete"
>
 
 <Trash2 /> Delete
</Button>
)}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete
            tool and remove its data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} >Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>


   </div>


   {/* Right side */}

  
   <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
     {/* Button */}
     <Link href={"https://"+tool?.website + "/?ref=700.tools"} target='_blank'>
     <Button variant="flat" radius="full" className="text-white shadow-lg bg-gradient-to-tr from-pink-500 to-blue-500">
Visit {tool?.toolName} <ExternalLink size={18} />
</Button>
       </Link>
   </div>
 </div>

 {/* Divider */}
 <div style={{ width: '100%', margin: '16px 0' }}>
   <hr />
 </div>

 {allplans.some(plan => plan.name) ? (
  <>
  <div className="flex items-center justify-center" >
  <ScrollArea className="border rounded-md w-96 whitespace-nowrap">
    <div className="flex p-4 space-x-4 w-max">
      {allplans.map((plan, index) => (
        plan.name ? (
          <figure key={plan.name} className="border rounded-md w-50 whitespace-nowrap shrink-0">
            <div className="overflow-hidden rounded-md">
              <Card className="max-w-xs mx-auto" decoration="top" style={{ borderRadius: '20' }} decorationColor="indigo">
                <Text style={{ textTransform: 'uppercase' }}>{plan.name}</Text>
                <Metric>$ {plan.name && plan.price ? plan.price : "0"}</Metric>
              </Card>
            </div>
          </figure>

        ) : null
      ))}
    </div>
    <ScrollBar orientation="horizontal" />
  </ScrollArea>
  </div>
  <div style={{ width: '100%', margin: '16px 0' }}>
  <hr />
</div>
</>
) : null}
 
          {/* desc with "Previous" and "Next" links */}
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
            {/* <Link href={"/" + url}><ChevronLeftCircle /></Link> */}

            {/* Top description */}
            <div>
              
              <div style={{paddingLeft:'5px', paddingRight:'5px'}} dangerouslySetInnerHTML={{ __html: tool.description || '' }} />
            </div>

            {/* <Link href={"/" + website}><ChevronRightCircle /></Link> */}
          </div>
        </div>
    ) : (
      <div className='w-full'>
        
        <Error />
      </div>
    )
  }
    </>
   
  )
}

export default ReviewID;

function getStatusColor(status : any) {
  switch (status) {
    case 'Accepted':
      return '#8be54d';
    case 'Rejected':
      return 'red';
    case 'In Review':
      return 'orange';
    default:
      return 'black'; // Default color for other statuses
  }
}
