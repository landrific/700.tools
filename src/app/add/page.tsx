"use client";

import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DatePage() {
  const router = useRouter();
  const [url, setUrl] = useState('');

  const handleSubmit = (event: any) => {
    event.preventDefault();
    
    // Your form submission logic here
    localStorage.setItem("website", url);
    router.push("/create");
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <form onSubmit={handleSubmit} className="w-full flex max-w-sm items-center space-x-2">
        <label htmlFor="websiteInput">Website:</label>
        <Input onChange={(event) => setUrl(event.target.value)} id="websiteInput" type="text" placeholder="Enter website URL" />
        <Button type="submit">Create</Button>
      </form>
    </div>
  );
}
