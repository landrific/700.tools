//"use client";
import prisma from "@/src/lib/prisma";
import { Button } from "@nextui-org/react";
import { ExternalLink } from "lucide-react";

interface Props {
  tool: any;
}

export default function VisitButton({ tool }: Props) {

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
