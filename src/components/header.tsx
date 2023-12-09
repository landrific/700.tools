import React from "react";
import {Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button} from "@nextui-org/react";
import {AcmeLogo} from "./AcmeLogo";
import Image from "next/image";
import { ThemeSwitcher } from "./theme-switcher"

import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import { Menu } from "./Account"
import { LoginButton, SignupButton } from "@/src/app/auth";
import { LogoutButton } from "@/src/app/auth";
import { signIn, signOut } from 'next-auth/react'
import { register } from "@/src/lib/register";
import {Badge, Avatar} from "@nextui-org/react";

import {Card, CardBody} from "@nextui-org/react";

export async function Header() {
    const session = await getServerSession(authOptions);

    const user = session?.user || {};

 

  if (session) {
    register();
  }
  
  return (
    <Navbar isBordered isBlurred={false}>
      <Link href="/">
       
        <Image style={{cursor:'pointer'}} src="/logo.png" height={50} width={100} alt="700.tools" />
      
      </Link>
      <NavbarContent className="hidden gap-4 sm:flex" justify="center">
        <NavbarItem>
          <Link color="foreground" href="#">
            Features
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link href="#" aria-current="page">
            Customers
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link color="foreground" href="#">
            Integrations
          </Link>
        </NavbarItem>
      </NavbarContent>
      <NavbarContent justify="end">
        
      

        <ThemeSwitcher />
        {session ? (
            <>
            

            <Menu />
            
            
            </>

        ) : (
          <>
            <NavbarItem className="hidden lg:flex">
          <LoginButton />
        </NavbarItem>
        <NavbarItem>
        <SignupButton />
            
          
          </NavbarItem>
          </>
        )} 
          
        
      </NavbarContent>
    </Navbar>
  );
}
