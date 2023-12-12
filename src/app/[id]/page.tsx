
import { useRouter } from 'next/navigation';
import prisma from '@/src/lib/prisma';


async function displayUsers({ params }: { params: { id: any } }) {
  const uu = params.id;


function convertTextToHtml(text: string) {
  return { __html: text };
}
  
const test = await prisma.test.upsert({
  where: {
    email: "digi.vcc@gmail.com",
  },
  update: {

    third: "pause",

  },

  create: {
    email: "digi.vcc@gmail.com",
    third: "active",
    
  },

 
 })


  return (
    <div>
     {uu}
     {test.id}
    </div>
  );
}

export default displayUsers;
