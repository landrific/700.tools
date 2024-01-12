"use client"

import { useState, useEffect } from 'react';
import styles from './Incrementer.module.css';

const Incrementer = ({ targetValue }) => {
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    const incrementInterval = setInterval(() => {
      if (currentValue < targetValue) {
        setCurrentValue((prevValue) => prevValue + 1);
      } else {
        clearInterval(incrementInterval);
      }
    }, 50);

    return () => {
      clearInterval(incrementInterval);
    };
  }, [currentValue, targetValue]);

  return (
    <div className={styles.incrementer}>
      {currentValue}
    </div>
  );
};

export default Incrementer;
