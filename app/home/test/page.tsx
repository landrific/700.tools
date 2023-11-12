"use client";

import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ApiCallComponent: React.FC = () => {
  const [result, setResult] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const url = "https://generativelanguage.googleapis.com/v1beta3/models/text-bison-001:generateText?key=AIzaSyDgsBDF7G656tW2erUMXDdQ9gbpp2ALzCc";
      
      const data = {
        prompt: {
          text: "morocco?",
        },
      };

      try {
        const response = await axios.post(url, data);
        setResult(JSON.stringify(response.data, null, 2));
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h1>API Call Result:</h1>
      <pre>{result}</pre>
    </div>
  );
};

export default ApiCallComponent;
