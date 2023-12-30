import { Submit } from "./submit"
import prisma from '@/src/lib/prisma';

import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import { redirect } from "next/navigation";

const metadata = {
  title: '700.tools - List and Grow Your Tools',
  description: "700.tools is a dynamic platform that empowers tool owners to effortlessly list their services, expand their reach, and maximize growth potential. Join our community of tool enthusiasts and enthusiasts alike, and experience the ultimate hub for tool sharing and discovery. Whether you're a professional offering your services or a user in need, 700.tools is your go-to destination for connecting and thriving in the world of tools.",
  image: 'https://cdn.700.tools/feature.jpg',
};

export default async function  Edit({ params }: { params: { id: any } }) {
    const session = await getServerSession(authOptions);

  const user = session?.user || {};

  const admin = await prisma.users.findUnique({
    where: {
      email: user.email || '',
  
    },
  });

  const tool = await prisma.tools.findUnique({
    where: {
      toolUrl: params.id,
  
    },
  });

  if (admin?.role !== "ADMIN" && user.email !== tool?.Owner || !tool) {
    redirect("/");
  } 



    return (
        <>
     <html lang="en">
      <head>
      <link rel="icon" type="image/x-icon" href="/favicon.png" sizes="any" />
    <title>{"Edit - " + metadata.title}</title>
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
        {admin?.role === "ADMIN" || user.email === tool.Owner && tool ? (
          <Submit user={user} tool={tool} />
        ) : (
        ''
        )
       
        }

</body>
    </html>
        </>
    )
}