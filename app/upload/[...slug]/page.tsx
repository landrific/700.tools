"use client";


import React, { useState, useEffect, use } from 'react';

import { register } from '@/lib/register';



function displayUsers({ params }: { params: { slug: any } }) {
  const [newUserName, setNewUserName] = useState('');
  const [users, setUsers] = useState<any[]>([]);
  const tool = params.slug + '';

 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

   
    
   await register(newUserName);

    alert(newUserName + "55");
   
   
  };

  function convertTextToHtml(text: string) {
    return { __html: text };
  }

  return (
    <div>
      <h1>User Details</h1>
      {users.map((user) => (
        <div key={user.id} dangerouslySetInnerHTML={convertTextToHtml(user.name)} />
      ))}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(e);
        }}
      >
        <label>
          New User Name:
          <input
            type="text"
            
            onChange={(e) => setNewUserName(e.target.value)}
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
