import prismadb from '@/lib/prismadb';
import Link from 'next/link';

const BlogsPage = async () => {
  const posts = await prismadb.tools.findMany({
    where: {
      isActive: true,
    },
    
  });

  return (
    <div className='max-w-4xl py-8 mx-auto'>
     {posts}
    </div>
  );
};

export default BlogsPage;