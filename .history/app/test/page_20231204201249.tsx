import prismadb from '@/lib/prismadb';
import Link from 'next/link';

const BlogsPage = async () => {
  const posts = await prismadb.tools.findMany({
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      isActive: true,
    },
  });

  return (
    <div className='max-w-4xl py-8 mx-auto'>
      <h1 className='mb-4 text-3xl font-bold'>Blogs</h1>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3'>
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/blogs/${post.id}`}
            className='p-4 bg-white rounded-md shadow-md'
          >
            <h2 className='text-xl font-bold'>{post.title}</h2>
            <p>Written by: {post.author?.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BlogsPage;