"use client";

import { createClient } from '@supabase/supabase-js';
import { useState, useEffect } from 'react';

// Initialize Supabase client
const supabase = createClient(
  "https://jegzxzbcgjwgjyldalor.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImplZ3p4emJjZ2p3Z2p5bGRhbG9yIiwicm9sZSI6ImFub24iLCJpYXQiOjE2OTk1NTE0MDMsImV4cCI6MjAxNTEyNzQwM30.bs5oMudwxsmPcDMwqzgeS5QabLHvetdX1iUggdieit8"
);

export default function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch data from Supabase
        const { data: result, error } = await supabase
          .from('users')
          .select('*')
          .single();

        if (error) {
          throw error;
        }

        console.log(result);
        setData(result);
      } catch (error) {
        console.error('Error fetching data from Supabase:', error.message);
      }
    };

    fetchData();
  }, []); // Empty dependency array to run the effect once on component mount

  return <div>Data: {JSON.stringify(data)}</div>;
}
