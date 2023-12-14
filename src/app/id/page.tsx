import prisma from "@/src/lib/prisma";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";

const generateRandomString = (length: number): string => {
  const characters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

export default async function App() {


  const myFunction = async () => {

    await prisma.tools.deleteMany();
    
    const baseToolName = 'CodeMancer Pro';
  const uniqueIdentifier = generateRandomString(6); // Adjust the length as needed

  const baseOwner = 'codemancerpro1@example.com';
  const uniqueOwnerIdentifier = generateRandomString(6); // Adjust the length as needed
  const owner = `${baseOwner}-${uniqueOwnerIdentifier}`;

  const toolName = `${baseToolName} ${uniqueIdentifier}`;
  const toolUrl = `${baseToolName} ${uniqueIdentifier}`;
  const slogan = 'Magic in Every Line';
  const description = 'Experience the enchantment of coding with CodeMancer Pro';
  
  const twitter = '@CodeMancerPro';
  const website = 'https://www.codemancerpro.com';
  const imageURL =
    'https://files.edgestore.dev/dj91o4gftcadelix/myPublicImages/_public/post/2bc9cf44-0e14-4386-976a-4021bf92b256.jpg';
  const isAccepted = true;

  const dynamicProperty1 = generateRandomString(10);

  const session = await getServerSession(authOptions);

    const user = session?.user || {};

    const getUser = await prisma.subscription.findUnique({
      where: { email: user.email || '' },
    });

await prisma.tools.createMany({

  data:
  [
    {
      toolName,
    toolUrl,
    description,
    Owner: owner,
    imageURL,
    twitter: twitter.replace('@', ''),
    website,
    isAccepted,
    paidTo: getUser?.renewsAt || '',
    },
  
],
skipDuplicates: true,


});

  }

  // Repeat the function 100 times
  const repeatFunction = () => {
    for (let i = 0; i < 700 ; i++) {
      myFunction();
    }
  };

  repeatFunction();

  //await prisma.tools.deleteMany({});

  return (
    <>
    CREATE...
    </>
  )
}