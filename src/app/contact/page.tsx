import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/components/ui/alert"

const metadata = {
  title: '700.tools - List and Grow Your Tools',
  description: "700.tools is a dynamic platform that empowers tool owners to effortlessly list their services, expand their reach, and maximize growth potential. Join our community of tool enthusiasts and enthusiasts alike, and experience the ultimate hub for tool sharing and discovery. Whether you're a professional offering your services or a user in need, 700.tools is your go-to destination for connecting and thriving in the world of tools.",
  image: 'https://cdn.700.tools/feature.jpg',
};

export default function Contact() {

    return (
      <html lang="en">
      <head>
      <link rel="icon" type="image/x-icon" href="/favicon.png" sizes="any" />
    <title>{"Contact - " + metadata.title}</title>
  <meta name="description" content={metadata.description} />
  <meta property="og:title" content={metadata.title} />
  <meta property="og:description" content={metadata.description} />
  <meta property="og:image" content={metadata.image} />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={metadata.title} />
  <meta name="twitter:description" content={metadata.description} />
  <meta name="twitter:image" content={metadata.image} />
  </head>
  <body>
        <div className="w-full" style={{ display: 'flex', paddingTop: '20px', justifyContent: 'center', alignItems: 'center', width: '100%' }}>

<Alert style={{paddingTop:'20px', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>

<AlertTitle><h1 style={{fontSize:'20px', marginBottom:'10px'}}>Contact Page</h1></AlertTitle>

<AlertDescription>
      <p style={{fontSize:'18px', marginBottom:'10px'}}>You can reach us at: <a href="mailto:support@700.tools">support@700.tools</a></p>
      <p style={{fontSize:'18px', marginBottom:'10px'}}>Follow us on social media:</p>
      <ul>
        <li>
        <a
    target="_blank"
    href={"https://twitter.com/700tools"}
    rel="noopener noreferrer"
    aria-label="Twitter"
    className="mr-2" // Add margin-right for spacing
  >
    
   
<svg className="fill-current" height="20" viewBox="0 0 1200 1227" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z"></path></svg>
  
  </a>
        </li>
        
      </ul>
      </AlertDescription>
</Alert>
        </div>

        </body>
    </html>
    )
}