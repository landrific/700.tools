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
  const regex = /<a class="text-14 font-normal text-dark-gray hover:text-blue pointer-events-none" href="\/posts\/[^"]+">([^<]+)<\/a>/;
  const match = html.match(regex);

  return match ? match[1] : 'Text not found';
}

// Function to extract the image URL up to the first `?auto=compress`
function extractImageUrl(html) {
  const regex = /<img [^>]*srcSet="([^"]*)/;
  const match = html.match(regex);

  if (match) {
    const url = match[1];
    const endIndex = url.indexOf('?auto=compress');
    return endIndex !== -1 ? url.substring(0, endIndex) : url;
  }

  return 'Image URL not found';
}

// Function to extract the URL from the JSON-like data
function extractWebsiteUrl(html) {
  const regex = /"websiteUrl":"(https:\/\/[^"]+)"/;
  const match = html.match(regex);

  return match ? match[1] : 'Website URL not found';
}

// Main component that displays the extracted text, image URL, and website URL
export default async function HtmlPage({ searchParams }) {
  const url = searchParams.url || 'https://example.com'; // Default URL if none provided
  let htmlContent = '';
  let extractedText = '';
  let extractedImageUrl = '';
  let extractedWebsiteUrl = '';

  try {
    htmlContent = await fetchHtmlContent(url);
    extractedText = extractAnchorText(htmlContent);
    extractedImageUrl = extractImageUrl(htmlContent);
    extractedWebsiteUrl = extractWebsiteUrl(htmlContent);
  } catch (error) {
    console.error('Error fetching or processing HTML:', error);
    extractedText = 'Failed to load text content';
    extractedImageUrl = 'Failed to load image URL';
    extractedWebsiteUrl = 'Failed to load website URL';
  }

  return (
    <div>
      <label>
        Extracted Text:
        <input type="text" value={extractedText} readOnly />
      </label>
      <br />
      <label>
        Extracted Image URL:
        <input type="text" value={extractedImageUrl} readOnly />
      </label>
      <br />
      <label>
        Extracted Website URL:
        <input type="text" value={extractedWebsiteUrl} readOnly />
      </label>
      <br />
      {extractedImageUrl !== 'Image URL not found' && (
        <img src={extractedImageUrl} alt="Extracted Image" />
      )}
    </div>
  );
}
