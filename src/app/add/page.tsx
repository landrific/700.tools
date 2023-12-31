"use client";

import { Button } from "@nextui-org/react";
import { Input } from "@nextui-org/react";
import { CheckCircle, Loader2 } from "lucide-react";

import { redirect, useRouter } from "next/navigation";
import { useState } from "react";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/components/ui/alert"


export default function DatePage() {
  const router = useRouter();
 
  
  const [url, setUrl] = useState('');
  const [isLoad, setLoad] = useState(false);

  

  const handleSubmit = async (event: any) => {
    event.preventDefault();
    setLoad(true);

    
    const cleanedUrl = url.replace(/^https?:\/\//, '');
    // Your form submission logic here
    localStorage.setItem("website", cleanedUrl);
    
    setUrl(cleanedUrl);
    
    router.push("/invite/new-year");
    
  };

  return (
    <>

    <div style={{ display: 'flex', paddingTop: '20px', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
      <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '450px', padding: '0 16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <Input
            
            label="Website"
        isRequired
        
            onChange={(event) => setUrl(event.target.value)}
            id="websiteInput"
            type="text"
            
            placeholder="eg. 700.tools"
            disabled={isLoad}
          />
          <Button color="primary" variant="shadow" type="submit" disabled={isLoad} style={{ width: '100%', marginTop:'10px' }}>
            {isLoad ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
              </>
            ) : (
              "Create"
            )}
          </Button>
        </div>
        
      </form>

      


    </div>

    

</>
  );
}
