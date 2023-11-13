
import React from 'react';
import { useRouter } from 'next/navigation';



async function displayUsers({ params }: { params: { id: any } }) {
  const uu = params.id;


function convertTextToHtml(text: string) {
  return { __html: text };
}
  
  return (
    <div>
     {uu}
    </div>
  );
}

export default displayUsers;
