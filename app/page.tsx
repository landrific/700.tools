"use client"

import Image from 'next/image'
import { Inter } from 'next/font/google'

import SignUpFormReact from './newsletter';


import data from './data/data';


const inter = Inter({ subsets: ['latin'] })

export default function Home() {
  const currentYear = new Date().getFullYear()
  const {
    
    description,
    copyrightText,
    newsletterheading,
    sitelogo,
    socialIcons,
    socialIconsHeading,
    title,
  } = data

  return (
    <>
      <main className="flex flex-col items-center justify-between min-h-screen bg-slate-950 ">
       

        <div className="relative flex flex-col place-items-center ">
          <h2 className='text-center font-heading text-6xl sm:text-7xl leading-[5rem] sm:leading-[7rem] lg:leading-[7rem] font-bold ' style={{margin: '30px 0px 5px 0px'}}>
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500'>{title}</span>
            <span className=''>⏳</span>
          </h2>
          <p className='max-w-3xl px-6 text-2xl font-thin text-center md:text-3xl text-slate-100' style={{margin: '20px 0px 0px 0px'}} dangerouslySetInnerHTML={{
            __html: description
          }}>
          </p>
        </div>
        
        <div className='mt-10 text-center lg:m-7 ' >
         
            <div>
              <label htmlFor="email" className="block text-sm font-light leading-6 text-slate-100">{newsletterheading}</label>
              <div className="flex flex-col mt-2 lg:flex md:flex-row">
              <SignUpFormReact />
              </div>
            </div>
          
        </div>
        <footer className='text-center text-slate-500'>
          <div className='my-4 text-center' >
            <ul className='flex flex-wrap justify-center lg:flex '>
              <li className='px-2'> {socialIconsHeading} </li>
              {socialIcons.map((social, index) =>
              (
                <li key={index} className='px-2 capitalize'>
                  <a target='_blank' href={social.link}> {social.icon}  </a>
                </li>
              )
              )}
            </ul>
          </div>
          <div className='' style={{marginBottom: '15px'}}>
            <p className='' dangerouslySetInnerHTML={{
              __html: copyrightText
            }}>
            </p>

          </div>
        </footer>

      </main>
    </>
  )
}