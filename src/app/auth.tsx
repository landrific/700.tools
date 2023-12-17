'use client'
import prisma from '@/src/lib/prisma';

import { signIn, signOut } from 'next-auth/react'

import {Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button} from "@nextui-org/react";
import { ExternalLink, Sparkles } from 'lucide-react';


export const LoginButton = () => {
  return <p style={{cursor: 'pointer'}} onClick={() => signIn()}>Login</p>
}

export const SignupButton = () => {
  return <Button size='md' onClick={() => window.location.href = ("/add")} variant="flat" radius="full" className="text-white shadow-lg bg-gradient-to-tr from-pink-500 to-blue-500">
  Get Started <Sparkles size={20} />
</Button>

}

<span>Log out</span>
export const LogoutButton = () => {
  return <span onClick={() => signOut()}>Log out</span>
}

interface Props {
 tool: any;
}

export const VisitButton = ({tool}: Props) => {
  
  const toolUrl = tool.toolUrl;

  async function handleClick() {

    
    if (tool) {
      
     
      await prisma.tools.update({
        where: {
          toolUrl: toolUrl,
        },
        data:{ Clicks: tool.Clicks + 1 }
      })

    
  }

  }


  return (
  <Button onClick={handleClick} variant="flat" radius="full" className="text-white shadow-lg bg-gradient-to-tr from-pink-500 to-blue-500">
  Visit {tool.toolName} <ExternalLink size={18} />
  </Button>
  )

}