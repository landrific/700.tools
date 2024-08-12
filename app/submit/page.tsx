import React from 'react';
import prisma from "@/lib/prisma";
import { getServerSession } from 'next-auth';
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Submit } from "./submit";

// Function to fetch the HTML content using AllOrigins API
async function fetchHtmlContent(url: any) {
  const apiUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
  const response = await fetch(apiUrl);

  if (!response.ok) {
    throw new Error('Failed to fetch HTML');
  }

  const data = await response.json();
  return data.contents; // `contents` contains the fetched HTML content in an escaped format
}

// Function to extract the text content from the specific anchor tag
function extractAnchorText(html: any) {
  const regex = /<a class="text-14 font-normal text-dark-gray hover:text-blue pointer-events-none" href="\/posts\/[^"]+">([^<]+)<\/a>/;
  const match = html.match(regex);

  return match ? match[1] : 'Text not found';
}

// Function to extract the image URL up to the first `?auto=compress`
function extractImageUrl(html: any) {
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
function extractWebsiteUrl(html: any) {
  const regex = /"websiteUrl":"(https:\/\/[^"]+)"/;
  const match = html.match(regex);

  return match ? match[1] : 'Website URL not found';
}

// Main component that handles authentication and HTML content extraction
export default async function AdminPage({ searchParams: any }) {
  const url = searchParams.url || 'https://example.com'; // Default URL if none provided

  // Fetch the session
  const session = await getServerSession(authOptions);

  // Extract user from session
  const user = session?.user || {};

  // Check if the user is an admin
  const admin = await prisma.users.findUnique({
    where: {
      email: user.email || '',
      role: "ADMIN",
    },
  });

  // Redirect to home page if not an admin
  if (!admin) {
    redirect("/");
    return null; // Ensure nothing is rendered after redirect
  }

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
      <h1>Admin Page</h1>
      {admin ? (
        <>
          <Submit admins={user} />
          <h2>Extracted Information</h2>
          <p>Extracted Text: {extractedText}</p>
          <p>Extracted Image URL: {extractedImageUrl}</p>
          <p>Extracted Website URL: {extractedWebsiteUrl}</p>
          {extractedImageUrl !== 'Image URL not found' && (
            <img src={extractedImageUrl} alt="Extracted Image" />
          )}
        </>
      ) : (
        <p>You are not authorized to view this content.</p>
      )}
    </div>
  );
                           }
