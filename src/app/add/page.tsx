"use client";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Loader2 } from "lucide-react"

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DatePage() {
  const router = useRouter();
  const [url, setUrl] = useState('');

  const [isLOAD, setisLoad] = useState(false);

  const handleSubmit = (event: any) => {
    event.preventDefault();
    setisLoad(true);
    
    // Your form submission logic here
    localStorage.setItem("website", url);
    router.push("/create");
    setisLoad(false);
  };

  return (
    <div style={{ display: 'flex', paddingTop:'20px', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
      <form onSubmit={handleSubmit} style={{ width: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
       
        <div style={{ display: 'flex', width: '100%' }}>
          <Input required onChange={(event) => setUrl(event.target.value)} id="websiteInput" type="text" style={{ flex: '1', marginRight: '8px' }} placeholder="Enter website URL" />
          <Button type="submit" disabled={isLOAD}>
            {isLOAD ? (
<>
<Loader2 className="mr-2 h-4 w-4 animate-spin" />
      </>

            ) : "Create" }
          
            
            
            </Button>
        </div>
      </form>
    </div>
  );
}
