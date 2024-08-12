import React from 'react';

// Function to fetch the HTML content using AllOrigins API
async function fetchHtmlContent(url) {
  const apiUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
  const response = await fetch(apiUrl);

  if (!response.ok) {
    throw new Error('Failed to fetch HTML');
  }

  const data = await response.json();
  return data.contents; // `contents` contains the fetched HTML content in an escaped format
}

// Function to extract the text content from the specific anchor tag
function extractAnchorText(html) {
  // Use a regular expression to match the specific anchor tag and extract the text content
  const regex = /<a class="text-14 font-normal text-dark-gray hover:text-blue pointer-events-none" href="\/posts\/[^"]+">([^<]+)<\/a>/;
  const match = html.match(regex);

  // Return the extracted text if a match is found, otherwise return a not found message
  return match ? match[1] : 'Text not found';
}

// Main component that displays the extracted anchor text
export default async function HtmlPage({ searchParams }) {
  const url = searchParams.url || 'https://example.com'; // Default URL if none provided
  let htmlContent = '';
  let extractedContent = '';

  try {
    htmlContent = await fetchHtmlContent(url);
    extractedContent = extractAnchorText(htmlContent);
  } catch (error) {
    console.error('Error fetching or processing HTML:', error);
    extractedContent = 'Failed to load content'; // Fallback content
  }

  return (
    <div>
      <p>Extracted Text: {extractedContent}</p>
    </div>
  );
}
