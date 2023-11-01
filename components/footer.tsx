import Link from "next/link"

import { LinkedinIcon, TwitterIcon, InstagramIcon } from "lucide-react";


export function Footer() {
  return (
    <footer className="mt-24 flex justify-center">
      <div className="space-y-12 pt-16">
        <nav className="space-x-6 text-center text-sm font-medium">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          
        </nav>

        
   

        <div className="flex items-center justify-center">
  <a
    target="_blank"
    href="https://twitter.com/nextjs"
    rel="noopener noreferrer"
    aria-label="Twitter"
    className="mr-2" // Add margin-right for spacing
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      className="r-18jsvk2 r-4qtqp9 r-yyyyoo r-rxcuwo r-1777fci r-m327ed r-dnmrzs r-494qqr r-bnwqim r-1plcrui r-lrvibr"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
    </svg>
  </a>

  <a
    target="_blank"
    href="https://www.linkedin.com/"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    className="mr-2" // Add margin-right for spacing
  >
    <LinkedinIcon />
  </a>

  <a
    target="_blank"
    href="https://www.instagram.com/"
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
