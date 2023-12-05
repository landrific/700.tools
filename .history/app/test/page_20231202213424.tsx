// pages/index.tsx

import React, { useState } from 'react';
import FilterComponent from '../components/FilterComponent';

const options = ['Option 1', 'Option 2', 'Option 3'];

const HomePage: React.FC = () => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleOptionChange = (newSelectedOption: string | null) => {
    setSelectedOption(newSelectedOption);
  };

  return (
    <div>
      <h1>Filter Example</h1>
      <FilterComponent
        label="Select an option:"
        options={options}
        selectedOption={selectedOption}
        onOptionChange={handleOptionChange}
      />
      <p>Selected Option: {selectedOption || 'None'}</p>
    </div>
  );
};

export default HomePage;
