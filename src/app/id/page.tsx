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

    //await prisma.tools.deleteMany();
    
    const baseToolName = 'CodeMancer Pro';
  const uniqueIdentifier = generateRandomString(6); // Adjust the length as needed

  const baseOwner = 'codemancerpro1@example.com';
  const uniqueOwnerIdentifier = generateRandomString(6); // Adjust the length as needed
  const owner = `${baseOwner}-${uniqueOwnerIdentifier}`;

  const toolName = `${baseToolName} ${uniqueIdentifier}`;
  const toolUrls = `${baseToolName} ${uniqueIdentifier}`;
  const toolUrl = toolUrls.replace(/\s/g, '-');

  const slogan = 'Magic in Every Line';
  const description = 'Experience the enchantment of coding with CodeMancer Pro';
  
  const twitter = '@CodeMancerPro';
  const website = 'https://www.codemancerpro.com';
  const imageURL =
    'https://files.edgestore.dev/dj91o4gftcadelix/myPublicImages/_public/post/d37e74f2-fd0b-44f1-bf51-6178912ba869.jpg';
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
    slogan,
    description,
    Owner: owner,
    imageURL,
    twitter: twitter.replace('@', ''),
    website,
    isAccepted,
    paidTo: "2024-01-15T23:03:06.000Z",
    },
  
],
skipDuplicates: true,


});

  }

  // Repeat the function 100 times
  const repeatFunction = () => {
    for (let i = 0; i < 10 ; i++) {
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