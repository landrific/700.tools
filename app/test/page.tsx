// pages/index.tsx

import { useEffect } from 'react';

const YourPage = () => {
  useEffect(() => {
    // Function to make the API call
    const callWebhookAPI = async () => {
      try {
        const response = await fetch('/api/webhooks', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          // Include your payload here if needed
          body: JSON.stringify({
            key: 'value',
            // Include your payload properties here
          }),
        });

        if (response.ok) {
          console.log('Webhook API call successful');
        } else {
          console.error('Webhook API call failed');
        }
      } catch (error) {
        console.error('Error calling webhook API:', error);
      }
    };

    // Call the function when the component mounts
    callWebhookAPI();
  }, []); // Empty dependency array ensures the effect runs once when the component mounts

  return (
    <div>
      <p>Your content goes here.</p>
    </div>
  );
};

export default YourPage;
