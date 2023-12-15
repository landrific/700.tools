"use client";

import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"

import { useRouter } from "next/navigation";

export default async function DatePage() {
  const router = useRouter();

 const storeSite = (url: any) => {

  localStorage.setItem("website", url);

  router.push("/create");

 }

  
  return (
    <div className="w-full flex w-full max-w-sm items-center space-x-2">
      <Input type="email" placeholder="Email" />
      <Button type="submit" onClick={storeSite}>Create</Button>
    </div>
  );
}
