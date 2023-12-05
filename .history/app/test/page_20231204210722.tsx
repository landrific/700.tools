import prismadb from '@/lib/prismadb';
import Link from 'next/link';

const BlogsPage = async () => {
  const posts = await prismadb.tools.findMany({
    where: {
      isActive: true,
    },
    
  });

  const toolsJson = JSON.stringify(posts, null, 2);

  return (
    <div className='max-w-4xl py-8 mx-auto'>
     <h1>Tools Data</h1>
      <pre>{toolsJson}</pre>
    </div>
  );
};

export default BlogsPage;