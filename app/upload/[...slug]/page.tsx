import { PrismaClient } from '@prisma/client';
import { useRouter } from 'next/navigation';

const prisma = new PrismaClient();

async function displayUsers({ params }: { params: { slug: any } }) {
  const uu = params.slug;


  const users = await prisma.user.findUnique({
    where: {
      toolName: uu +"",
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
     {usersArray.map((product) => (
      <div dangerouslySetInnerHTML={convertTextToHtml(product.name)} />
     ))
    }

      <h1>Users</h1>
      <pre>
        <code>{usersJson}</code>
      </pre>
    </div>
  );
}

export default displayUsers;
