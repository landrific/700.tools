import Image from 'next/image'
import { Inter } from 'next/font/google'



import data from './data/data';


const inter = Inter({ subsets: ['latin'] })

export default function Home() {
  const currentYear = new Date().getFullYear()
  const {
    sitename,
    sitetagline,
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
      <main className="flex flex-col items-center justify-between min-h-screen p-5 bg-slate-950 lg:p-12">
        <div className="z-10 items-center justify-between w-full max-w-5xl text-sm ">

          <div className="bottom-0 left-0 flex items-end justify-center w-full h-30 md:h-48 lg:static lg:h-auto lg:w-auto lg:bg-none">
            <a
              className="flex gap-2 p-4 pointer-events-none place-items-center lg:pointer-events-auto lg:p-0"
              href="/"
              rel="noopener noreferrer"
            >
              <div className='flex flex-col text-center'>
                <h1 className='text-2xl font-semibold lgtext-4xl text-sky-400/100 '> {sitename} </h1>
                <p className='m-2 font-medium text-2 text-slate-100'>{sitetagline}</p>
              </div>
            </a>
          </div>
        </div>

        <div className="relative flex flex-col place-items-center ">
          <h2 className='text-center font-heading m-10 text-6xl sm:text-7xl lg:text-8xl leading-[5rem] sm:leading-[7rem] lg:leading-[7rem] font-bold '>
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500'>{title}</span>
            <span className=''>⏳</span>
          </h2>
          <p className='max-w-3xl px-6 m-5 text-2xl font-thin text-center md:text-3xl text-slate-100' dangerouslySetInnerHTML={{
            __html: description
          }}>
          </p>
        </div>
        <div className='p-3 mt-10 text-center lg:m-7 w-80' >
          <form className="space-y-6" action="#" method="POST">
            <div>
              <label htmlFor="email" className="block text-sm font-light leading-6 text-slate-100">{newsletterheading}</label>
              <div className="flex flex-col mt-2 lg:flex md:flex-row">
                <input id="email" name="email" type="email" placeholder='Email address' autoComplete="email" required className="block w-full placeholder:text-gray-500 pl-[10px] focus:outline-none border-0 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 mr-0 rounded-none p-2" />
                <button className='p-2 mt-2 ml-0 text-white border-2 rounded-none bg-slate-950 sm:w-auto border-slate-100 md:mt-0'>Subscribe</button>
              </div>
            </div>
          </form>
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
          <div className=''>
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