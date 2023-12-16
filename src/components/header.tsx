import React from "react";
import {Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button} from "@nextui-org/react";
import {AcmeLogo} from "./AcmeLogo";
import Image from "next/image";
import { ThemeSwitcher } from "./theme-switcher"

import { NavbarMenu, NavbarMenuItem, NavbarMenuToggle } from "@nextui-org/react";

import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import { Menu } from "./Account"
import { LoginButton, SignupButton } from "@/src/app/auth";
import { LogoutButton } from "@/src/app/auth";
import { signIn, signOut } from 'next-auth/react'
import { register } from "@/src/lib/register";
import {Badge, Avatar} from "@nextui-org/react";


export async function Header() {
    const session = await getServerSession(authOptions);

    const user = session?.user || {};
  if (session) {
    register();
  }
  
  const menuItems = [
    "Profile",
    "Dashboard",
    "Activity",
    "Analytics",
    "System",
    "Deployments",
    "My Settings",
    "Team Settings",
    "Help & Feedback",
    "Log Out",
  ];

  const isMenuOpen: any = false;


  return (
    <Navbar onMenuOpenChange={isMenuOpen} isBordered isBlurred={false}>
              

      <Link href="/">
       
        <Image style={{cursor:'pointer', maxHeight:'50px'}} src="/logo.png" height={50} width={100} alt="700.tools" />
      
      </Link>
      <NavbarContent className="hidden gap-4 sm:flex" justify="center">
        <NavbarItem>
          <Link color="foreground" href="/roadmap">
            Roadmap
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link href="/pricing" aria-current="page">
            Pricing
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link color="foreground" href="/features">
            Features
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link color="foreground" href="/contact">
            Contact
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

      <NavbarMenu>
        {menuItems.map((item, index) => (
          <NavbarMenuItem key={`${item}-${index}`}>
            <Link
              color={
                index === 2 ? "primary" : index === menuItems.length - 1 ? "danger" : "foreground"
              }
              className="w-full"
              href="#"
              size="lg"
            >
              {item}
            </Link>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>

    </Navbar>
  );
}
