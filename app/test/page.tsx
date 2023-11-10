"use client";

import React, { useState, useEffect } from 'react';

const YourComponent = () => {
  const [apiStatus, setApiStatus] = useState(''); // Possible values: 'success', 'error', or ''

  useEffect(() => {
    const callWebhookAPI = async () => {
      try {
        await fetch('/api/webhooks', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            key: 'value',
            // Include your payload properties here
          }),
        });

        // Update the API status to indicate success
        setApiStatus('success');
      } catch (error) {
        console.error('Error calling webhook API:', error);

        // Update the API status to indicate error
        setApiStatus('error');
      }
    };

    callWebhookAPI();
  }, []);

  return (
    <div>
      {apiStatus === 'success' && (
        <p>Webhook API call successful! Do something with the success.</p>
      )}

      {apiStatus === 'error' && (
        <p>Oops! There was an error with the Webhook API call.</p>
      )}

      {apiStatus === '' && <p>Your content goes here.</p>}
    </div>
  );
};

export default YourComponent;
