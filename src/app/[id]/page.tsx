import prisma from '@/src/lib/prisma';
import { getPageTitle } from '../utils';
import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button, Chip } from '@nextui-org/react';
import { ArrowRightCircle, ChevronLeftCircle, ChevronRightCircle, ExternalLink } from 'lucide-react';
import Error from './404';
import DatePage from '../add/page';

export default async function checkSubscription({ params }: { params: { id: any } }) {

  const session = await getServerSession(authOptions);

  const user = session?.user || {};

  const tool = await prisma.tools.findUnique({
    where: {
      toolUrl: params.id,
      
      paidTo: {
        gt: new Date(),
      }
    },
  });

  if (tool && tool.isAccepted) {
    
    await prisma.tools.update({
      where: { toolUrl: params.id },
      data: {
        views: (tool?.views ?? 0) + 1,
      },
    });
  }

  async function handleClick() {

    if (tool && tool.isAccepted) {
      
    await prisma.tools.update({
      where: { toolUrl: params.id },
      data: {
        Clicks: (tool?.views ?? 0) + 1,
      },
    });

  }

  }

  const tools = await prisma.tools.findMany({
    where: {
      isAccepted: true,
      paidTo: {
        gte: new Date()
      }
    }
  });
  
  let previousRandomIndex1 = -1;
  let previousRandomIndex2 = -1;
  
  const getRandomIndex = (previousIndex: any) => {
    let randomIndex;
  
    do {
      randomIndex = Math.floor(Math.random() * tools.length);
    } while (randomIndex === previousIndex);
  
    getRandomIndex;
    return randomIndex;
  };
  
  // Get the first random tool
  const randomIndex1 = getRandomIndex(previousRandomIndex1);
  const randomTool1 = tools[randomIndex1];
  
  // Assign the URL to the variable named 'website1'
  const website = randomTool1.toolUrl;
  
  // Update the previous index for the next iteration
  previousRandomIndex1 = randomIndex1;
  
  // Get the second random tool
  const randomIndex2 = getRandomIndex(previousRandomIndex2);
  const randomTool2 = tools[randomIndex2];
  
  // Assign the URL to the variable named 'website2'
  const url = randomTool2.toolUrl;
  
  // Update the previous index for the next iteration
  previousRandomIndex2 = randomIndex2;
  
  // Now you can use 'website1' and 'website2' for the tool URLs
  
  let status = '';

  if (user.email === tool?.Owner) {
    if (tool?.isAccepted) {
      status = 'Accepted';
    } else if (tool?.isRejected) {
      status = 'Rejected';
    } else {
      status = 'In Review';
    }
  } 
 

  return (
    <>
    

    {(tool && tool?.isAccepted) || (tool && tool?.Owner === user.email) ? (
 <div className='w-full'>



 {/* Left side */}
 <div style={{ alignItems: 'center' }}>
   <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
    
     {/* Circular Image */}
     <img
       src={tool.imageURL} // Replace with the actual path to your image
       alt={tool.toolName}
       style={{ width: '90px', height: '90px', borderRadius: '10%' }}
     />

    {/* Title, Status, and Twitter */}
    <div style={{ marginLeft: '12px' }}>
              
              
       {/* Title */}

      

       <h1 style={{fontSize:'24px'}}><strong>{tool?.toolName} </strong>
       </h1> 

       {/* Status */}
{tool.Owner === user.email && (
                <span style={{
                  backgroundColor: getStatusColor(status),
                  fontWeight: "18px",
                  padding: '2px 15px 2px 15px',
                  borderRadius: '50px',
                }}>
                  {status}
                </span>
              )}

       {tool?.twitter ? (
       <div>

       <Link href={"https://x.com/"+tool?.twitter} target='_blank'>
         <span >
         
<div style={{ display: 'flex', alignItems: 'center' }}>
 <svg className="fill-current" height="12" viewBox="0 0 1200 1227" width="14" xmlns="http://www.w3.org/2000/svg">
   <path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z"></path>
 </svg>
 <span style={{ marginLeft: '4px' }}>@{tool.twitter}</span>
</div>


         </span>
         </Link>
       </div>
) : null}

       {/* Slogan in gray */}
      {tool?.slogan && <p style={{ color: 'gray' }}>{tool.slogan}</p> }
     </div>
   </div>

   {/* Right side */}

  
   <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
     {/* Button */}

<div onClick={handleClick} >
     <Link href={"https://"+tool?.website} target='_blank'>
     <Button variant="flat" radius="full" className="text-white shadow-lg bg-gradient-to-tr from-pink-500 to-blue-500">
Visit {tool?.toolName} <ExternalLink size={18} />
</Button>
       </Link>
       </div>

       
   </div>
 </div>

 {/* Divider */}
 <div style={{ width: '100%', margin: '16px 0' }}>
   <hr />
 </div>


 
          {/* desc with "Previous" and "Next" links */}
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
            {/* <Link href={"/" + url}><ChevronLeftCircle /></Link> */}

            {/* Top description */}
            <div>
              
              <div style={{paddingLeft:'5px', paddingRight:'5px'}} dangerouslySetInnerHTML={{ __html: tool.description || '' }} />
            </div>

            {/* <Link href={"/" + website}><ChevronRightCircle /></Link> */}
          </div>
        </div>
    ) : (
      <div className='w-full'>
        
        <Error />
      </div>
    )
  }
    </>
   
  )
}

function getStatusColor(status : any) {
  switch (status) {
    case 'Accepted':
      return '#248624';
    case 'Rejected':
      return 'red';
    case 'In Review':
      return 'orange';
    default:
      return 'black'; // Default color for other statuses
  }
}
