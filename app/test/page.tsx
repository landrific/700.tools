import React from 'react';

const MyComponent: React.FC = () => {
  const handleButtonClick = async () => {
    try {
      const user = await prismadb.user.findUnique({
        where: { id: "111" },
      });

      if (user) {
        await prismadb.user.update({
          where: { id: "111" },
          data: { name: "9999", email: "888", toolName: "lan" },
        });
      } else {
        await prismadb.user.create({
          data: { name: "tt", email: "iii", toolName: "lan" },
        });

      alert('Success: Data updated or created.');
    } catch (error) {
      console.error('Error:', error);
      alert('Error: Something went wrong. Please check the console for details.');
    }
  };

  return (
    <div>
      <button onClick={handleButtonClick}>Fetch Data</button>
    </div>
  );
};

export default MyComponent;
