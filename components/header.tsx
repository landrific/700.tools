"use client"
import { Image } from "@nextui-org/react"
import { useState } from "react"
import Link from "next/link"
import { MenuIcon } from "lucide-react"

import { ThemeSwitcher } from "./theme-switcher"

export function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const toggleMobileMenu = () => setIsMobileOpen(!isMobileOpen)

  return (
    <nav style={{paddingTop: '10px', paddingBottom: '10px'}}>
      <div className="mx-auto">
        <div className="relative flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="text-3xl font-black">
              <Image src="/logo.png" width="130px" height="30px" />
            </Link>
          </div>

          <div className="hidden sm:ml-12 sm:flex sm:items-center">
          <div className="space-x-6 text-sm font-medium">

            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
          </div> 
          </div>
          <div className="flex items-center">
            <ThemeSwitcher />
            <button
              onClick={toggleMobileMenu}
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-black focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >


              <span className="sr-only">Open main menu</span>
              <MenuIcon className="h-5 w-5" style={{color: '#2b90a7'}} />
            </button>
          </div>
        </div>
      </div>

      <div
        className={`space-y-4 px-2 sm:hidden ${
          isMobileOpen ? "block" : "hidden"
        }`}
        id="mobile-menu"
      >
        <div>
          <Link href="/" onClick={toggleMobileMenu}>
            Home
          </Link>
        </div>
        <div>
          <Link href="/about" onClick={toggleMobileMenu}>
            About
          </Link>
        </div>
      </div>
    </nav>
  )
}
