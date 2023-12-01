"use client"

import React from 'react';


const options = ['Option 1', 'Option 2', 'Option 3', 'Option 4'];

const Home: React.FC = () => {
  const handleOptionSelected = (selectedOption: string) => {
    console.log(`Selected option: ${selectedOption}`);
    // Add your logic for handling the selected option here
  };

  return (
    <div>
      <h1>Horizontal Slider</h1>
      
    </div>
  );
};

export default Home;
