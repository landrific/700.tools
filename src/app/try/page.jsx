"use client";

// components/ApiExample.js
import { useState, useEffect } from 'react';

const ApiExample = () => {
  const [apiData, setApiData] = useState(null);

  useEffect(() => {
    // Fetch data from the API endpoint
    fetch('/api/try')
      .then((response) => response.json())
      .then((data) => setApiData(data))
      .catch((error) => console.error('Error fetching data:', error));
  }, []);

  return (
    <div>
      <h2>API Example</h2>
      {apiData ? (
        <p>{apiData.message}</p>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default ApiExample;
