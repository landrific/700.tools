
import { LinkedinIcon, TwitterIcon, InstagramIcon } from "lucide-react";
import Link from "next/link"
import Image from "next/image";
import React, { useState } from 'react';

export function Footer() {
  const twitter = process.env.NEXT_PUBLIC_TWITTER_HANDLE;
  const linkedin = process.env.NEXT_PUBLIC_LINKEDIN_HANDLE;
  const instagram = process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE;

  return (
    <footer className="mt-24 flex justify-center">
      <div className="space-y-12 pt-16">
        <nav className="space-x-6 text-center text-sm font-medium">
        <Link href="/" >
        
          
          <Image alt="700.tools" src="/logo.png" height={50} width={100} />
          
       
        </Link>

          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          
          <Link href={'/contact'} ><li className="text-gray-500 text-md pb-2 font-semibold hover:{hover} cursor-pointer">
							Contact
						</li></Link>
        </nav>

        
   

        <div className="flex items-center justify-center">
  <a
    target="_blank"
    href={"https://twitter.com/"+twitter}
    rel="noopener noreferrer"
    aria-label="Twitter"
    className="mr-2" // Add margin-right for spacing
  >
    
   
<svg className="fill-current" height="20" viewBox="0 0 1200 1227" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z"></path></svg>
  </a>

  <a
    target="_blank"
    href={"https://www.linkedin.com/in/"+linkedin}
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    className="mr-2" // Add margin-right for spacing
  >
    <LinkedinIcon />
  </a>

  <a
    target="_blank"
    href={"https://www.instagram.com/"+instagram}
    rel="noopener noreferrer"
    aria-label="Instagram"
  >
   <InstagramIcon />
  </a>
</div>


        <div className="text-center">
          <p className="text-sm text-gray-500" style={{paddingBottom: '20px'}}>
            &copy; <Link href="/">{process.env.NEXT_PUBLIC_SITE_NAME}</Link>.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
