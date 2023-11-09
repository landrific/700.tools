import { PrismaClient } from '@prisma/client';

import { useRouter } from 'next/navigation';

const prisma = new PrismaClient();


async function displayUsers({ params }: { params: { id: any | null } }) {
   
  const uu: any | null = params.id;


 
  const users = await prisma.users.findMany({
    where: {
      name: uu,
      
    },
  });

   // Assuming you have 'usersJson' as a JSON string
const usersJson = JSON.stringify(users, null, 2);

// Parse the JSON string into a JavaScript object
const usersArray = [JSON.parse(usersJson)];

function convertTextToHtml(text: string) {
  return { __html: text };
}

  return (
    <div>
  

  {users.map((user) => (
            <div dangerouslySetInnerHTML={convertTextToHtml(user.name)} />
          ))}
    </div>
  );
}

export default displayUsers;
