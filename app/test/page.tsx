import React from 'react';

const MyComponent: React.FC = () => {
  const handleButtonClick = async () => {
    try {
      const response = await fetch('/updateOrCreateUser', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: "111" }),
      });

      if (response.ok) {
        const data = await response.json();
        alert(data.message);
      } else {
        alert('Error: Something went wrong. Please check the console for details.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error: Something went wrong. Please check the console for details.');
    }
  };

  return (
    <div>
      <button onClick={handleButtonClick}>Update or Create User</button>
    </div>
  );
};

export default MyComponent;
