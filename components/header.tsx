
import Link from "next/link"
import { MenuIcon } from "lucide-react"
import Image from "next/image"
import { ThemeSwitcher } from "./theme-switcher"

import { getServerSession } from 'next-auth'
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { Menu } from "./Account"

export async function Header() {
 

  

  return (
    <nav className="mb-12">
      <div className="mx-auto">
        <div className="relative flex items-center justify-between h-16">
          
          <div className="flex items-center justify-center flex-1 sm:items-stretch ">
          <div className="flex items-center shrink-0">
              <Link href="/" className="text-3xl font-black">
                <Image src={"/logo.png"} height={50} width={100} alt="700.tools" />
              </Link>
            </div>
            <div className="sm:ml-12 sm:flex sm:items-center">
              <div className="space-x-6 text-sm font-medium">
              <Link href={process.env.NEXT_PUBLIC_SITE_URL + ""}>Home</Link>
          <Link href={process.env.NEXT_PUBLIC_SITE_URL + ""}>Blogs</Link>
          
          
          <Link href={process.env.NEXT_PUBLIC_SITE_URL + "about"}>About</Link>
              </div>
            </div>
          </div>
          <ThemeSwitcher />
          <div style={{marginLeft: '5px'}}> <Menu /></div>
          
        </div>
      </div>

     
    </nav>
  )
}
