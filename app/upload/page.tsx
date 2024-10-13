"use client"

import { useState } from 'react';

const RenewalPage: React.FC = () => {
  // Simulate subscription attributes
  const [attributes, setAttributes] = useState({
    created_at: '2024-10-13T15:10:04.000000Z', // Example created_at date
    product_name: '700.tools (1 Month)', // Example product (can be changed to test)
  });

  // Function to calculate the renewal date
  const calculateRenewalDate = (createdAt: string, productName: string): string => {
    // Parse the created_at string into a Date object
    let renewsAt = new Date(createdAt);

    // Adjust renewsAt based on the product_name
    if (productName === '700.tools (1 Month)') {
      renewsAt.setMonth(renewsAt.getMonth() + 1); // Add 1 month
    } else if (productName === '700.tools (1 Year)') {
      renewsAt.setFullYear(renewsAt.getFullYear() + 1); // Add 1 year
    } else if (productName === '700.tools (One Time Payment)') {
      renewsAt.setFullYear(renewsAt.getFullYear() + 120); // Add 100 years
    }

    // Return the renewsAt date as an ISO string for display
    return renewsAt.toISOString();
  };

  // Calculate renewsAt based on the current attributes
  const renewsAtDate = calculateRenewalDate(attributes.created_at, attributes.product_name);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Subscription Renewal Date</h1>
      <div>
        <strong>Product Name:</strong> {attributes.product_name}
      </div>
      <div>
        <strong>Created At:</strong> {attributes.created_at}
      </div>
      <div style={{ marginTop: '20px' }}>
        <strong>Renewal Date:</strong> {renewsAtDate}
      </div>

      <h2 style={{ marginTop: '40px' }}>Change Subscription Type</h2>
      <button
        onClick={() => setAttributes({ ...attributes, product_name: '700.tools (1 Month)' })}
        style={{ marginRight: '10px' }}
      >
        Set 1 Month
      </button>
      <button
        onClick={() => setAttributes({ ...attributes, product_name: '700.tools (1 Year)' })}
        style={{ marginRight: '10px' }}
      >
        Set 1 Year
      </button>
      <button
        onClick={() => setAttributes({ ...attributes, product_name: '700.tools (One Time Payment)' })}
      >
        Set One Time Payment
      </button>
    </div>
  );
};

export default RenewalPage;
