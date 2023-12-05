"use client";
import { useState } from 'react';
import prismadb from '@/lib/prismadb';
import Link from 'next/link';

const BlogsPage = async () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const posts = await prismadb.tools.findMany({
    orderBy: {
      createdAt: 'desc',
    },
    
  });

  const filteredPosts = posts.filter(post =>
    post.toolName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className='max-w-4xl mx-auto py-8'>
      <h1 className='text-3xl font-bold mb-4'>Blogs</h1>
      
      {/* Add search input */}
      <input
        type="text"
        placeholder="Search by title"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className='mb-4 p-2 border border-gray-300 rounded-md'
      />
      
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
        {filteredPosts.map((post) => (
          <Link
            key={post.toolName}
            href={`/blogs/${post.toolName}`}
            className='bg-white p-4 rounded-md shadow-md'
          >
            <h2 className='text-xl font-bold'>{post.toolName}</h2>
            <p>Written by: {post.Owner}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BlogsPage;
