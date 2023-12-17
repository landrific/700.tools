//"use client";
import prisma from "@/src/lib/prisma";
import { Button } from "@nextui-org/react";
import { ExternalLink } from "lucide-react";



export default function VisitButton() {

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert("tool");
      };

  return (
    <form onSubmit={handleSubmit}>
        <button type="submit">Submit</button>
    </form>
  );
}
