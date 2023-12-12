
import { useRouter } from 'next/navigation';
import prisma from '@/src/lib/prisma';


async function displayUsers({ params }: { params: { id: any } }) {
  const uu = params.id;


function convertTextToHtml(text: string) {
  return { __html: text };
}
  

  return (
    <div>
     {uu}
     
    </div>
  );
}

export default displayUsers;
