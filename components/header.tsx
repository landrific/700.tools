"use client"
import { getServerSession } from 'next-auth'
import { authOptions } from '../app/api/auth/[...nextauth]/route'

import Image from "next/image";
import { useState, useEffect } from "react"
import Link from "next/link"
import { MenuIcon } from "lucide-react"
import { Analytics } from '@vercel/analytics/react';
import React from "react";
import {Navbar, NavbarBrand, NavbarMenuToggle, NavbarMenuItem, NavbarMenu, NavbarContent, NavbarItem, Button} from "@nextui-org/react";

import {AcmeLogo} from "./AcmeLogo";

import { ThemeSwitcher } from "./theme-switcher"
import { Account } from "./Account";

export async function Header() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    const fetchSession = async () => {
      const session = await getServerSession(authOptions);
      setSession(session);
    };

    fetchSession();
  }, []);

  const user = session?.user || {};

  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const toggleMobileMenu = () => setIsMobileOpen(!isMobileOpen)
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const menuItems = [
    "Home",
    "Blog",
    "About",
    
  ];

  return (
    
        <Navbar
      isBordered
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen} style={{paddingTop: '10px', paddingBottom: '10px'}}
    >
      <NavbarContent className="sm:hidden" justify="start">
        <NavbarMenuToggle aria-label={isMenuOpen ? "Close menu" : "Open menu"} />
      </NavbarContent>

      <NavbarContent className="pr-3 sm:hidden " justify="center">
      <Link href="/" >
        <NavbarBrand style={{padding: '8px'}}>
          
          <Image alt="700.tools" src="/logo.png" height={50} width={100} />
          
        </NavbarBrand>
        </Link>
      </NavbarContent>

      <NavbarContent className="justify-center hidden gap-4 sm:flex" >
      <Link href="/" >
        <NavbarBrand style={{padding: '8px'}}>
          
          <Image alt="700.tools" src="/logo.png" height={50} width={130} />
          
        </NavbarBrand>
        </Link>
        <NavbarItem>
          <Link color="foreground" href="/">
            Home
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link href="upload" aria-current="page">
            UPLOAD
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link color="foreground" href="/about">
            About
          </Link>
        </NavbarItem>
      </NavbarContent>

      <NavbarContent justify="end">
      <ThemeSwitcher />
        
        

      </NavbarContent>

<Account />

      <NavbarMenu>
        {menuItems.map((item, index) => (
          <NavbarMenuItem key={`${item}-${index}`}>
            <Link
              className="w-full"
              color={
                index === 2 ? "warning" : index === menuItems.length - 1 ? "danger" : "foreground"
              }
              href={item}
             
            >
              {item}
            </Link>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
      <Analytics />
    </Navbar>
  )
}
