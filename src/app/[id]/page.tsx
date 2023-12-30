import prisma from "@/src/lib/prisma";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import ToolID from "./tool";
import Error from "./404";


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
    
    await prisma.analytics.create({
      data: {
        Owner: tool?.Owner,
        toolUrl: params.id,
        views: 1,
      }
    })
  } 



  return (
    <>
    <html lang="en">
      <head>
      <link rel="icon" type="image/x-icon" href="/favicon.png" sizes="any" />

<title>{tool?.toolName + " - 700.tools"}</title>

  <meta name="description" content={tool?.description} />
  <meta property="og:title" content={tool?.toolName + " - 700.tools"} />
  <meta property="og:description" content={tool?.description} />
  <meta property="og:image" content={tool?.imageURL} />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={tool?.toolName + " - 700.tools"} />
  <meta name="twitter:description" content={tool?.description} />
  <meta name="twitter:image" content={tool?.imageURL} />
  </head>
  <body>
{tool ? (
 <ToolID user={user} tool={tool} />
) : (
  <Error />
)
}
</body>
</html>
    
    </>
   
  )
}
