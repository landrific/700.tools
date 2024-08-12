// app/html-page/page.js
import React from 'react';

async function fetchHtmlContent(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch HTML');
  }
  return response.text();
}

export default async function HtmlPage({ searchParams }) {
  const url = searchParams.url || 'https://example.com'; // Default URL if none provided
  let htmlContent = '';

  try {
    htmlContent = await fetchHtmlContent(url);
  } catch (error) {
    console.error('Error fetching HTML:', error);
    htmlContent = '<p>Failed to load content</p>'; // Fallback content
  }

  return (
    <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
  );
      }
