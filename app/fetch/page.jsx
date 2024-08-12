import React from 'react';

// Function to fetch the HTML content from the provided URL
async function fetchHtmlContent(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch HTML');
  }
  return response.text();
}

// Function to escape HTML characters for safe display as plain text
function escapeHtml(html) {
  return html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Main component that displays the HTML source code
export default async function HtmlPage({ searchParams }) {
  const url = searchParams.url || 'https://example.com'; // Default URL if none provided
  let htmlContent = '';

  try {
    htmlContent = await fetchHtmlContent(url);
  } catch (error) {
    console.error('Error fetching HTML:', error);
    htmlContent = '<p>Failed to load content</p>'; // Fallback content
  }

  // Escape HTML to display it as plain text
  const escapedHtmlContent = escapeHtml(htmlContent);

  return (
    <pre style={{ whiteSpace: 'pre-wrap', wordWrap: 'break-word' }}>
      {escapedHtmlContent}
    </pre>
  );
}
