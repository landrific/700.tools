// components/FilterComponent.tsx

import React, { ChangeEvent } from 'react';
import styles from './FilterComponent.module.css'; // Import your CSS module

interface FilterComponentProps {
  label: string;
  options: string[];
  selectedOption: string | null;
  onOptionChange: (selectedOption: string | null) => void;
}

const FilterComponent: React.FC<FilterComponentProps> = ({
  label,
  options,
  selectedOption,
  onOptionChange,
}) => {
  const handleOptionChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const newSelectedOption = event.target.value !== 'none' ? event.target.value : null;
    onOptionChange(newSelectedOption);
  };

  return (
    <div>
      <label>{label}</label>
      <select
        className={styles.filterSelect} // Apply your custom styles using a CSS module
        value={selectedOption || 'none'}
        onChange={handleOptionChange}
      >
        <option value="none" disabled>Select an option</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterComponent;
