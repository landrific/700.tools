import React from 'react';
import { register } from '@/lib/register';
import { PrismaClient } from '@prisma/client';

import { useRouter } from 'next/navigation';

const prisma = new PrismaClient();

async function displayUsers({ params }: { params: { slug: any } }) {
  let newUserName = ''; // Directly manage the state within the component
  const [users, setUsers] = React.useState<any[]>([]);
  const tool = params.slug + '';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await register(newUserName);

      // Display a success message or perform additional actions if needed
      alert(`User "${newUserName}" registered successfully`);

      // Fetch and update the users after registration
      const response = await fetchUsers();
      setUsers(response);
    } catch (error) {
      console.error('Error registering user:', error);
      // Display an error message or handle the error appropriately
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await prisma.users.findMany({
        where: {
          toolName: tool,
        },
      });
      return response;
    } catch (error) {
      console.error('Error fetching users:', error);
      return [];
    }
  };

  const convertTextToHtml = (text: string) => {
    return { __html: text };
  };

  return (
    <div>
      <h1>User Details</h1>
      {users.map((user) => (
        <div key={user.id} dangerouslySetInnerHTML={convertTextToHtml(user.name)} />
      ))}

      <form onSubmit={handleSubmit}>
        <label>
          New User Name:
          <input
            type="text"
            onChange={(e) => (newUserName = e.target.value)}
          />
        </label>
        <button type="submit">Create/Update User</button>
      </form>

      <pre>
        <code>{JSON.stringify(users, null, 2)}</code>
      </pre>
    </div>
  );
}

export default displayUsers;
