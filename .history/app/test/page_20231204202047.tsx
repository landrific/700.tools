import prismadb from '@/lib/prismadb';
import Link from 'next/link';

const BlogsPage = ({ posts }) => {
  return (
    <div className='max-w-4xl py-8 mx-auto'>
      <h1 className='mb-4 text-3xl font-bold'>Blogs</h1>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3'>
        {posts.map((post) => (
          <Link key={post.id} href={`/blogs/${post.id}`}>
            <a className='block p-4 bg-white rounded-md shadow-md'>
              <h2 className='text-xl font-bold'>{post.name}</h2>
              <p>Written by: {post.owner}</p>
              <p>Date: {post.date}</p>
              {/* Include other properties as needed */}
            </a>
          </Link>
        ))}
      </div>
    </div>
  );
};

export async function getServerSideProps() {
  const prismaPosts = await prismadb.tools.findMany({
    where: {
      isActive: true,
    },
  });

  // Map Prisma data to the desired structure
  const posts = prismaPosts.map((prismaPost) => ({
    id: prismaPost.id,
    name: prismaPost.toolName,
    type: prismaPost.category,
    promoted: prismaPost.isPromoted,
    slogan: prismaPost.slogan,
    image: prismaPost.imageURL,
    owner: prismaPost.Owner, // Assuming owner is the Twitter handle
    date: formatDateString(prismaPost.createdAt), // Format date as 'DD/MM/YYYY'
  }));

  return {
    props: { posts },
  };
}

// Helper function to format the date
function formatDateString(date) {
  const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
  return new Date(date).toLocaleDateString('en-GB', options);
}

export default BlogsPage;
