import { PrismaClient } from '@prisma/client';
import Link from 'next/link';
import { useParams } from 'next/navigation';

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

function convertTextToHtml(text: any) {
  return { __html: text };
}

function handlbtn() {
  
}

  return (
    <div>
  {users.map((user) => (
          <div key={user?.id} dangerouslySetInnerHTML={convertTextToHtml(user.name)} />
        ))}

  {users.map((user) => (
            <Link key={user.email} href={"/tools/" + user.email} >
              <div dangerouslySetInnerHTML={convertTextToHtml(user?.name)} />
            </Link>
          ))}
    </div>
  );
}

export default displayUsers;
