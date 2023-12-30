import prisma from "@/src/lib/prisma";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import ToolID from "./tool";
import Error from "./404";
import RootLayout from "../layout";

const metadata = {
  title: '700.tools - List and Grow Your Tools',
  description: "700.tools is a dynamic platform that empowers tool owners to effortlessly list their services, expand their reach, and maximize growth potential. Join our community of tool enthusiasts and enthusiasts alike, and experience the ultimate hub for tool sharing and discovery. Whether you're a professional offering your services or a user in need, 700.tools is your go-to destination for connecting and thriving in the world of tools.",
  image: 'https://cdn.700.tools/feature.jpg',
};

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
    <RootLayout title={tool?.toolName} image={tool?.imageURL}>
{tool ? (
 <ToolID user={user} tool={tool} />
) : (
  <Error />
)
}
</RootLayout>
    </>
   
  )
}
