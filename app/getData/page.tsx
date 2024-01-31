import prisma from '@/lib/prisma';

const SettingsPage = async () => {
   
  const tools = await prisma.tools.findMany();

  const all = JSON.stringify(tools, null, 2);

  return ( 
    <div className="w-full">
     {all}
    </div>
   );
}
 
export default SettingsPage;

