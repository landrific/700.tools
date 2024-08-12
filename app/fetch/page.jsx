import React from 'react';
import cheerio from 'cheerio';

// Function to fetch the HTML content using AllOrigins API
async function fetchHtmlContent(url) {
  const apiUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
  const response = await fetch(apiUrl);

  if (!response.ok) {
    throw new Error('Failed to fetch HTML');
  }

  const data = await response.json();
  return data.contents; // `contents` contains the fetched HTML content
}

// Function to extract the specific anchor tag
function extractAnchorTag(html) {
  const $ = cheerio.load(html);
  
  // Assuming you want to find the specific anchor tag with the `href` matching `/posts/folio-wallet-app`
  const anchorTag = $('a[href="/posts/folio-wallet-app"]');

  // If the tag is found, return its HTML content; otherwise, return a not found message
  return anchorTag.length > 0 ? $.html(anchorTag) : '<p>Anchor tag not found</p>';
}

// Main component that displays the extracted anchor tag
export default async function HtmlPage({ searchParams }) {
  const url = searchParams.url || 'https://example.com'; // Default URL if none provided
  let htmlContent = '';
  let extractedContent = '';

  try {
    htmlContent = await fetchHtmlContent(url);
    extractedContent = extractAnchorTag(htmlContent);
  } catch (error) {
    console.error('Error fetching or processing HTML:', error);
    extractedContent = '<p>Failed to load content</p>'; // Fallback content
  }

  // Escape HTML to display it as plain text
  const escapedHtmlContent = extractedContent;

  return (
    <div dangerouslySetInnerHTML={{ __html: escapedHtmlContent }} />
  );
}
